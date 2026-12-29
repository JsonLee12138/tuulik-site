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
  filterChangelogEntries,
  isBetaNewerThanStable,
  isUserFacingChangelogEntry,
  normalizeRawRelease,
} from "../src/lib/releases-core.ts";
import {
  formatBytes,
  pickLatestTag,
  refreshHeaderMeta,
  refreshLatestChangelog,
  refreshLatestReleases,
  resetReleasesClientCache,
} from "../src/lib/releases-client.ts";
import { ifNoneMatchMatches, normalizeEtag, readReleasesFromR2 } from "../src/lib/releases-r2.ts";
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

function createFakeR2Bucket(rawText, etag = '"abc123"') {
  const calls = [];
  return {
    calls,
    async get(key) {
      calls.push(key);
      if (rawText === null) return null;
      if (rawText instanceof Error) throw rawText;
      return {
        httpEtag: etag,
        etag,
        async text() {
          return rawText;
        },
      };
    },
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

test("ETag helpers normalize quotes and match weak/list If-None-Match headers", () => {
  assert.equal(normalizeEtag("abc"), '"abc"');
  assert.equal(normalizeEtag('"abc"'), '"abc"');
  assert.equal(normalizeEtag('W/"abc"'), '"abc"');
  assert.equal(normalizeEtag(""), null);
  assert.equal(ifNoneMatchMatches('"abc"', '"abc"'), true);
  assert.equal(ifNoneMatchMatches('W/"abc"', '"abc"'), true);
  assert.equal(ifNoneMatchMatches('"other", W/"abc"', '"abc"'), true);
  assert.equal(ifNoneMatchMatches("*", '"abc"'), true);
  assert.equal(ifNoneMatchMatches('"xyz"', '"abc"'), false);
});

test("api/releases.json serves directly from R2 with ETag/304, falls back cleanly, and never calls GitHub", async () => {
  const originalFetch = globalThis.fetch;
  let fetchCalls = 0;
  globalThis.fetch = async () => {
    fetchCalls += 1;
    throw new Error("api/releases.json must never make outbound HTTP requests");
  };

  const livePayload = {
    ...bundledReleases,
    stars: 42,
    stable: {
      ...(bundledReleases.stable ?? bundledReleases.beta),
      tag: "v9.9.9",
      name: "Tuulik 9.9.9",
      prerelease: false,
    },
  };
  const liveBucket = createFakeR2Bucket(JSON.stringify(livePayload), '"etag-v999"');

  try {
    // 1. Live R2 hit
    const res1 = await apiRoute.handleReleasesRequest(
      new Request("https://tuulik.jsonlee12138.com/api/releases.json"),
      { bucket: liveBucket },
    );
    assert.equal(res1.status, 200);
    assert.equal(res1.headers.get("X-Releases-Source"), "r2");
    assert.equal(res1.headers.get("Cache-Control"), "public, max-age=0, must-revalidate");
    assert.equal(res1.headers.get("ETag"), '"etag-v999"');
    const body1 = await res1.json();
    assert.equal(body1.stable?.tag, "v9.9.9");
    assert.equal(body1.stars, 42);
    assert.deepEqual(liveBucket.calls, ["site/releases.json"]);

    // 2. Conditional 304 Not Modified (including weak ETag)
    const res304 = await apiRoute.handleReleasesRequest(
      new Request("https://tuulik.jsonlee12138.com/api/releases.json", {
        headers: { "If-None-Match": 'W/"etag-v999"' },
      }),
      { bucket: liveBucket },
    );
    assert.equal(res304.status, 304);
    assert.equal(res304.headers.get("X-Releases-Source"), "r2");
    assert.equal(res304.headers.get("ETag"), '"etag-v999"');
    assert.equal(await res304.text(), "");

    // 3. Missing object falls back cleanly to bundled snapshot
    const missingRes = await apiRoute.handleReleasesRequest(
      new Request("https://tuulik.jsonlee12138.com/api/releases.json"),
      { bucket: createFakeR2Bucket(null) },
    );
    assert.equal(missingRes.status, 200);
    assert.equal(missingRes.headers.get("X-Releases-Source"), "fallback");
    assert.equal(missingRes.headers.get("ETag"), null);
    const missingBody = await missingRes.json();
    assert.equal(missingBody.repo, bundledReleases.repo);

    // 4. Corrupt JSON falls back cleanly
    const corrupt = await readReleasesFromR2({
      bucket: createFakeR2Bucket("{not-json"),
      fallback: bundledReleases,
    });
    assert.equal(corrupt.source, "fallback");
    assert.equal(corrupt.etag, null);

    // 5. Missing bucket falls back cleanly
    const noBucketRes = await apiRoute.handleReleasesRequest(
      new Request("https://tuulik.jsonlee12138.com/api/releases.json"),
      { bucket: null },
    );
    assert.equal(noBucketRes.status, 200);
    assert.equal(noBucketRes.headers.get("X-Releases-Source"), "fallback");

    // 6. Invalid schema falls back cleanly
    const badSchema = await readReleasesFromR2({
      bucket: createFakeR2Bucket(
        JSON.stringify({ repo: "x", changelog: [], stable: null, beta: null }),
      ),
      fallback: bundledReleases,
    });
    assert.equal(badSchema.source, "fallback");

    assert.equal(fetchCalls, 0, "API route must never call fetch()/GitHub");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("releases-client deduplicates per-page-load requests, uses cache: no-cache, and never touches sessionStorage or GitHub", async () => {
  const originalWindow = globalThis.window;
  const originalStorage = globalThis.sessionStorage;
  const originalFetch = globalThis.fetch;

  const requested = [];
  let storageTouches = 0;

  resetReleasesClientCache();
  globalThis.window = {};
  globalThis.sessionStorage = {
    getItem() {
      storageTouches += 1;
      return null;
    },
    setItem() {
      storageTouches += 1;
    },
    removeItem() {
      storageTouches += 1;
    },
  };
  globalThis.fetch = async (url, init) => {
    requested.push({ url: String(url), cache: init?.cache });
    await new Promise((resolve) => setTimeout(resolve, 10));
    return new Response(
      JSON.stringify({
        ...bundledReleases,
        stars: requested.length * 10,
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

    assert.equal(requested.length, 1, "concurrent calls must share a single fetch");
    assert.equal(requested[0].url, "/api/releases.json");
    assert.equal(requested[0].cache, "no-cache");
    assert.equal(r1.stars, 10);
    assert.equal(h1.stars, 10);
    assert.equal(c1.live, true);

    // Subsequent call within same page load reuses in-memory memo
    const samePageMeta = await refreshHeaderMeta({ tag: "v1.0.0", stars: 0 });
    assert.equal(requested.length, 1);
    assert.equal(samePageMeta.stars, 10);

    // Fresh page load resets memo and revalidates /api/releases.json
    resetReleasesClientCache();
    const freshMeta = await refreshHeaderMeta({ tag: "v1.0.0", stars: 0 });
    assert.equal(requested.length, 2);
    assert.equal(freshMeta.stars, 20);
    assert.equal(storageTouches, 0, "must not cache releases in sessionStorage");
    assert.equal(
      requested.every(
        (req) =>
          !req.url.includes("api.github.com") && !req.url.includes("raw.githubusercontent.com"),
      ),
      true,
    );
  } finally {
    resetReleasesClientCache();
    globalThis.window = originalWindow;
    globalThis.sessionStorage = originalStorage;
    globalThis.fetch = originalFetch;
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

test("isBetaNewerThanStable hides stale betas and surfaces newer prereleases", () => {
  assert.equal(
    isBetaNewerThanStable(
      { tag: "v1.4.0", publishedAt: "2026-12-22T08:23:58Z" },
      { tag: "v1.3.1-beta.2", publishedAt: "2026-12-19T16:04:13Z" },
    ),
    false,
  );
  assert.equal(
    isBetaNewerThanStable(
      { tag: "v1.4.0", publishedAt: "2026-12-22T08:23:58Z" },
      { tag: "v1.5.0-beta.1", publishedAt: "2026-12-24T08:00:00Z" },
    ),
    true,
  );
  assert.equal(
    isBetaNewerThanStable(
      { tag: "v1.4.0", publishedAt: "2026-12-22T08:23:58Z" },
      { tag: "v1.4.0-beta.1", publishedAt: "2026-12-20T08:00:00Z" },
    ),
    false,
  );
  assert.equal(
    isBetaNewerThanStable(null, { tag: "v1.0.0-beta.1", publishedAt: "2026-12-01T00:00:00Z" }),
    true,
  );
  assert.equal(
    isBetaNewerThanStable({ tag: "v1.4.0", publishedAt: "2026-12-22T08:23:58Z" }, null),
    false,
  );
});

test("isUserFacingChangelogEntry keeps stable releases and hides CI-only prereleases", () => {
  assert.equal(
    isUserFacingChangelogEntry({
      version: "1.4.0",
      tag: "v1.4.0",
      date: "2026-12-22",
      prerelease: false,
      releaseUrl: "https://example.com/1.4.0",
      sections: { features: [], fixes: [], improvements: ["Bug fixes"] },
    }),
    true,
  );
  assert.equal(
    isUserFacingChangelogEntry({
      version: "1.3.1-beta.2",
      tag: "v1.3.1-beta.2",
      date: "2026-12-19",
      prerelease: true,
      releaseUrl: "https://example.com/1.3.1-beta.2",
      sections: { features: [], fixes: [], improvements: ["Pin wrangler in CI"] },
    }),
    false,
  );
  assert.equal(
    isUserFacingChangelogEntry({
      version: "1.5.0-beta.1",
      tag: "v1.5.0-beta.1",
      date: "2026-12-24",
      prerelease: true,
      releaseUrl: "https://example.com/1.5.0-beta.1",
      sections: { features: ["Added managed AI opt-in"], fixes: [], improvements: [] },
    }),
    true,
  );
});

test("filterChangelogEntries strictly separates stable, beta, and all releases", () => {
  const sample = [
    {
      version: "1.4.1-beta.4",
      tag: "v1.4.1-beta.4",
      date: "2026-12-28",
      prerelease: true,
      releaseUrl: "https://example.com/1.4.1-beta.4",
      sections: { features: ["Feature in beta"], fixes: [], improvements: [] },
    },
    {
      version: "1.4.0",
      tag: "v1.4.0",
      date: "2026-12-22",
      prerelease: false,
      releaseUrl: "https://example.com/1.4.0",
      sections: { features: ["Stable feature"], fixes: [], improvements: [] },
    },
    {
      version: "1.3.1-beta.2",
      tag: "v1.3.1-beta.2",
      date: "2026-12-19",
      prerelease: true,
      releaseUrl: "https://example.com/1.3.1-beta.2",
      sections: { features: [], fixes: [], improvements: ["CI chore"] },
    },
  ];

  assert.deepEqual(
    filterChangelogEntries(sample, "stable").map((e) => e.tag),
    ["v1.4.0"],
  );
  assert.deepEqual(
    filterChangelogEntries(sample, "beta").map((e) => e.tag),
    ["v1.4.1-beta.4", "v1.3.1-beta.2"],
  );
  assert.deepEqual(
    filterChangelogEntries(sample, "all").map((e) => e.tag),
    ["v1.4.1-beta.4", "v1.4.0", "v1.3.1-beta.2"],
  );
  // Falls back to all entries if there are no stable releases
  assert.deepEqual(
    filterChangelogEntries([sample[0]], "stable").map((e) => e.tag),
    ["v1.4.1-beta.4"],
  );
});
