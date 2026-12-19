import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  buildChangelogFromReleases,
  classifyAsset,
  fetchGitHubReleasesPayload,
  normalizeRawRelease,
} from "../src/lib/releases-core.ts";
import {
  formatBytes,
  pickLatestTag,
  refreshHeaderMeta,
  refreshLatestChangelog,
  refreshLatestReleases,
} from "../src/lib/releases-client.ts";
import { isStrictMode, syncReleases } from "./sync-releases.mjs";

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      !/\.[a-z]+$/i.test(specifier) &&
      context.parentURL?.startsWith("file:")
    ) {
      const candidate = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(fileURLToPath(candidate))) {
        return nextResolve(candidate.href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const apiRoute = await import("../src/pages/api/releases.json.ts");
const bundledReleases = JSON.parse(
  readFileSync(new URL("../src/data/releases.json", import.meta.url), "utf8"),
);

function makeRawRelease(tag, prerelease = true) {
  const ver = tag.replace(/^v/, "");
  return {
    tag_name: tag,
    name: `Tuulik ${ver}`,
    body: "## Features\n- Added browser sign-in polish\n",
    published_at: "2026-12-09T07:32:04Z",
    prerelease,
    draft: false,
    html_url: `https://github.com/JsonLee12138/Tuulik/releases/tag/${tag}`,
    assets: [
      {
        name: `tuulik-${ver}-aarch64-macos.dmg`,
        browser_download_url: `https://example.com/${tag}/tuulik.dmg`,
        size: 26_578_780,
      },
      {
        name: `tuulik-${ver}-aarch64-macos.dmg.sha256`,
        browser_download_url: `https://example.com/${tag}/tuulik.dmg.sha256`,
        size: 98,
      },
      {
        name: "SHA256SUMS",
        browser_download_url: `https://example.com/${tag}/SHA256SUMS`,
        size: 2048,
      },
    ],
  };
}

function parseEdgeTtlMs(cacheControl) {
  const sMaxAge = cacheControl.match(/s-maxage=(\d+)/i);
  if (sMaxAge) return Number(sMaxAge[1]) * 1000;
  const maxAge = cacheControl.match(/max-age=(\d+)/i);
  if (maxAge) return Number(maxAge[1]) * 1000;
  return 0;
}

function createFakeCache(getNow) {
  const store = new Map();
  const keyOf = (req) => (typeof req === "string" ? req : req.url);

  return {
    async match(req) {
      const key = keyOf(req);
      const entry = store.get(key);
      if (!entry) return undefined;
      if (getNow() >= entry.expiresAt) {
        store.delete(key);
        return undefined;
      }
      return entry.response.clone();
    },
    async put(req, response) {
      const key = keyOf(req);
      const ttlMs = parseEdgeTtlMs(response.headers.get("Cache-Control") || "");
      store.set(key, {
        response: response.clone(),
        expiresAt: getNow() + ttlMs,
      });
    },
    async delete(req) {
      return store.delete(keyOf(req));
    },
    _store: store,
  };
}

test("classifyAsset ignores checksums/zsync and classifies Tuulik desktop binaries", () => {
  for (const ignored of ["tuulik.dmg.sha256", "SHA256SUMS", "tuulik.AppImage.zsync"]) {
    assert.equal(
      classifyAsset({
        name: ignored,
        browser_download_url: `https://example.com/${ignored}`,
        size: 100,
      }),
      null,
    );
  }

  const dmg = classifyAsset({
    name: "tuulik-0.1.0-beta.4-aarch64-macos.dmg",
    browser_download_url: "https://example.com/tuulik.dmg",
    size: 1000,
  });
  assert.equal(dmg?.os, "macos");
  assert.equal(dmg?.arch, "aarch64");
  assert.equal(dmg?.format, ".dmg");
});

test("fetchGitHubReleasesPayload falls back to GitHub release bodies when CHANGELOG.md is absent", async () => {
  const payload = await fetchGitHubReleasesPayload({
    repo: "JsonLee12138/Tuulik",
    fetchImpl: async (url) => {
      if (url.endsWith("/repos/JsonLee12138/Tuulik")) {
        return new Response(JSON.stringify({ stargazers_count: 15 }), { status: 200 });
      }
      if (url.includes("/releases?")) {
        return new Response(JSON.stringify([makeRawRelease("v0.1.0-beta.4", true)]), {
          status: 200,
        });
      }
      return new Response("", { status: 404 });
    },
  });

  assert.equal(payload.stars, 15);
  assert.equal(payload.beta?.tag, "v0.1.0-beta.4");
  assert.equal(payload.changelog.length, 1);
  assert.deepEqual(payload.changelog[0].sections.features, ["Added browser sign-in polish"]);
  assert.equal(pickLatestTag(payload), "v0.1.0-beta.4");
  assert.equal(formatBytes(10 * 1024 * 1024), "10.0 MB");
  assert.equal(apiRoute.prerender, false);
  assert.ok(normalizeRawRelease(makeRawRelease("v0.1.0-beta.4", true)));
  assert.equal(buildChangelogFromReleases([makeRawRelease("v0.1.0-beta.4", true)]).length, 1);
  assert.ok(bundledReleases.beta || bundledReleases.stable);
});

test("api/releases.json caches live responses for <=5m and executes two-stage backoff (300s -> 3600s -> reset)", async () => {
  const originalFetch = globalThis.fetch;
  const originalCachesDescriptor = Object.getOwnPropertyDescriptor(globalThis, "caches");
  let now = 1_700_000_000_000;
  let upstreamMode = "ok";
  let fetchCalls = 0;

  const fakeCache = createFakeCache(() => now);
  Object.defineProperty(globalThis, "caches", {
    configurable: true,
    value: { default: fakeCache },
  });

  globalThis.fetch = async (url) => {
    fetchCalls += 1;
    if (upstreamMode === "fail") {
      return new Response("rate limited", { status: 403 });
    }
    const target = String(url);
    if (target.endsWith("/repos/JsonLee12138/Tuulik")) {
      return new Response(JSON.stringify({ stargazers_count: 88 }), { status: 200 });
    }
    if (target.includes("/releases?")) {
      return new Response(JSON.stringify([makeRawRelease("v1.3.0", false)]), { status: 200 });
    }
    return new Response("", { status: 404 });
  };

  const callGet = () =>
    apiRoute.GET({
      request: new Request("https://tuulik.jsonlee12138.com/api/releases.json"),
    });

  try {
    // 1. Live fetch
    const live1 = await callGet();
    assert.equal(live1.status, 200);
    assert.equal(live1.headers.get("X-Releases-Source"), "live");
    assert.equal(live1.headers.get("X-Releases-Backoff"), null);
    assert.equal(
      live1.headers.get("Cache-Control"),
      "public, max-age=60, s-maxage=240, stale-while-revalidate=60",
    );
    const liveData1 = await live1.json();
    assert.equal(liveData1.stable?.tag, "v1.3.0");
    assert.equal(liveData1.stars, 88);
    const callsAfterLive = fetchCalls;
    assert.ok(callsAfterLive > 0);

    // 2. Cache hit within 240s
    now += 120_000;
    const liveHit = await callGet();
    assert.equal(liveHit.headers.get("X-Releases-Source"), "live");
    assert.equal(fetchCalls, callsAfterLive, "must serve from caches.default within 240s");

    // 3. First failure after live cache expires -> 300s backoff
    now += 121_000;
    upstreamMode = "fail";
    const fb1 = await callGet();
    assert.equal(fb1.status, 200);
    assert.equal(fb1.headers.get("X-Releases-Source"), "fallback");
    assert.equal(fb1.headers.get("X-Releases-Backoff"), "300");
    assert.equal(fb1.headers.get("Cache-Control"), "public, max-age=60, s-maxage=300");
    const callsAfterFb1 = fetchCalls;

    // 4. Cached fallback within 300s
    now += 150_000;
    const fb1Hit = await callGet();
    assert.equal(fb1Hit.headers.get("X-Releases-Backoff"), "300");
    assert.equal(fetchCalls, callsAfterFb1, "must honor 300s backoff cache");

    // 5. Second consecutive failure after 300s -> 3600s backoff
    now += 151_000;
    const fb2 = await callGet();
    assert.equal(fb2.status, 200);
    assert.equal(fb2.headers.get("X-Releases-Source"), "fallback");
    assert.equal(fb2.headers.get("X-Releases-Backoff"), "3600");
    assert.equal(fb2.headers.get("Cache-Control"), "public, max-age=60, s-maxage=3600");
    const callsAfterFb2 = fetchCalls;

    // 6. Cached fallback within 3600s
    now += 1_800_000;
    const fb2Hit = await callGet();
    assert.equal(fb2Hit.headers.get("X-Releases-Backoff"), "3600");
    assert.equal(fetchCalls, callsAfterFb2, "must honor 3600s backoff cache");

    // 7. Recovery after 3600s resets backoff state
    now += 1_801_000;
    upstreamMode = "ok";
    const recovered = await callGet();
    assert.equal(recovered.status, 200);
    assert.equal(recovered.headers.get("X-Releases-Source"), "live");
    assert.equal(recovered.headers.get("X-Releases-Backoff"), null);
    assert.equal(
      recovered.headers.get("Cache-Control"),
      "public, max-age=60, s-maxage=240, stale-while-revalidate=60",
    );

    // 8. Subsequent single failure restarts backoff at 300s (proving reset worked)
    now += 241_000;
    upstreamMode = "fail";
    const fbAfterReset = await callGet();
    assert.equal(fbAfterReset.headers.get("X-Releases-Source"), "fallback");
    assert.equal(fbAfterReset.headers.get("X-Releases-Backoff"), "300");
    assert.equal(fbAfterReset.headers.get("Cache-Control"), "public, max-age=60, s-maxage=300");
  } finally {
    globalThis.fetch = originalFetch;
    if (originalCachesDescriptor) {
      Object.defineProperty(globalThis, "caches", originalCachesDescriptor);
    } else {
      delete globalThis.caches;
    }
  }
});

test("releases-client deduplicates concurrent requests, enforces 60s sessionStorage TTL, and never calls GitHub directly", async () => {
  const originalWindow = globalThis.window;
  const originalStorage = globalThis.sessionStorage;
  const originalFetch = globalThis.fetch;
  const originalNow = Date.now;

  let now = 1_700_000_000_000;
  const storageMap = new Map();
  const requestedUrls = [];

  globalThis.window = {};
  globalThis.sessionStorage = {
    getItem: (key) => storageMap.get(key) ?? null,
    setItem: (key, value) => storageMap.set(key, String(value)),
    removeItem: (key) => storageMap.delete(key),
  };
  Date.now = () => now;
  globalThis.fetch = async (url) => {
    requestedUrls.push(String(url));
    await new Promise((resolve) => setTimeout(resolve, 10));
    return new Response(
      JSON.stringify({
        ...bundledReleases,
        stars: requestedUrls.length * 10,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  };

  try {
    const [r1, h1, c1] = await Promise.all([
      refreshLatestReleases(bundledReleases),
      refreshHeaderMeta({ tag: "v1.0.0", stars: 0 }),
      refreshLatestChangelog([]),
    ]);

    assert.equal(requestedUrls.length, 1, "concurrent calls must share a single fetch");
    assert.equal(requestedUrls[0], "/api/releases.json");
    assert.equal(r1.stars, 10);
    assert.equal(h1.stars, 10);
    assert.equal(c1.live, true);

    // Within 60s TTL -> served from sessionStorage
    now += 30_000;
    const cachedMeta = await refreshHeaderMeta({ tag: "v1.0.0", stars: 0 });
    assert.equal(requestedUrls.length, 1, "call within 60s must reuse sessionStorage cache");
    assert.equal(cachedMeta.stars, 10);

    // Past 60s TTL -> fetches fresh payload
    now += 31_000;
    const freshMeta = await refreshHeaderMeta({ tag: "v1.0.0", stars: 0 });
    assert.equal(requestedUrls.length, 2, "call after 60s must refetch /api/releases.json");
    assert.equal(freshMeta.stars, 20);
    assert.equal(
      requestedUrls.every(
        (u) => !u.includes("api.github.com") && !u.includes("raw.githubusercontent.com"),
      ),
      true,
    );
  } finally {
    globalThis.window = originalWindow;
    globalThis.sessionStorage = originalStorage;
    globalThis.fetch = originalFetch;
    Date.now = originalNow;
  }
});

test("sync-releases supports strict mode abort and non-strict fallback preservation", async () => {
  assert.equal(isStrictMode([], {}), false);
  assert.equal(isStrictMode(["--strict"], {}), true);
  assert.equal(isStrictMode([], { SYNC_RELEASES_STRICT: "1" }), true);
  assert.equal(isStrictMode([], { SYNC_RELEASES_STRICT: "true" }), true);

  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "tuulik-sync-test-"));
  const outPath = path.join(tmpDir, "releases.json");
  const sentinel = `${JSON.stringify({ stars: 7, stable: { tag: "v1.0.0" } }, null, 2)}\n`;
  writeFileSync(outPath, sentinel, "utf8");

  const failingFetch = async () => new Response("rate limited", { status: 403 });

  try {
    const skipped = await syncReleases({
      outPath,
      strict: false,
      fetchImpl: failingFetch,
    });
    assert.equal(skipped, null);
    assert.equal(readFileSync(outPath, "utf8"), sentinel);

    await assert.rejects(
      () =>
        syncReleases({
          outPath,
          strict: true,
          fetchImpl: failingFetch,
        }),
      /GitHub releases API returned 403/,
    );
    assert.equal(readFileSync(outPath, "utf8"), sentinel);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});
