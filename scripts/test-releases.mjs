import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  buildChangelogFromReleases,
  classifyAsset,
  fetchGitHubReleasesPayload,
  normalizeRawRelease,
} from "../src/lib/releases-core.ts";
import { formatBytes, pickLatestTag } from "../src/lib/releases-client.ts";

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
