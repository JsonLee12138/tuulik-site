import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  detectPlatformSync,
  parsePlatformFromSignals,
  pickRecommendedArtifact,
  pickSiblingArtifacts,
} from "../src/lib/platform-detect.ts";

const releases = JSON.parse(
  readFileSync(new URL("../src/data/releases.json", import.meta.url), "utf8"),
);

test("Client Hints resolve Windows and macOS architectures", () => {
  assert.deepEqual(
    parsePlatformFromSignals({
      uaDataPlatform: "Windows",
      uaDataArch: "arm",
      ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    }),
    { os: "windows", arch: "aarch64", source: "client-hints" },
  );

  assert.deepEqual(
    parsePlatformFromSignals({
      uaDataPlatform: "macOS",
      uaDataArch: "arm",
      ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
      platform: "MacIntel",
    }),
    { os: "macos", arch: "aarch64", source: "client-hints" },
  );
});

test("detectPlatformSync returns safe macOS aarch64 default in Node SSR", () => {
  assert.deepEqual(detectPlatformSync(), { os: "macos", arch: "aarch64", source: "default" });
});

test("pickRecommendedArtifact and pickSiblingArtifacts select primary and siblings from synced release", () => {
  const active = releases.stable ?? releases.beta;
  assert.ok(active, "releases.json must include a stable or beta release");
  const { macos, linux, windows } = active.downloads;

  const macPrimary = pickRecommendedArtifact(macos, "macos", "aarch64");
  assert.equal(macPrimary?.format, ".dmg");
  assert.equal(macPrimary?.arch, "aarch64");
  assert.deepEqual(
    pickSiblingArtifacts(macos, macPrimary, "aarch64").map((a) => a.format),
    [".zip"],
  );

  const linuxPrimary = pickRecommendedArtifact(linux, "linux", "x86_64");
  assert.equal(linuxPrimary?.format, "AppImage");
  assert.equal(linuxPrimary?.arch, "x86_64");

  const winPrimary = pickRecommendedArtifact(windows, "windows", "x86_64");
  assert.equal(winPrimary?.format, "-setup.exe");
  assert.equal(winPrimary?.arch, "x86_64");
});
