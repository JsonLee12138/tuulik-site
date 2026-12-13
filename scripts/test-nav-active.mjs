import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { HOME_NAV_SECTIONS, parseHomeNavHash, resolveHomeNavKey } from "../src/lib/nav-active.ts";

test("HOME_NAV_SECTIONS exposes features section", () => {
  assert.deepEqual(HOME_NAV_SECTIONS, ["features"]);
});

test("parseHomeNavHash resolves #features and ignores other hashes", () => {
  assert.equal(parseHomeNavHash("#features"), "features");
  assert.equal(parseHomeNavHash("#FEATURES"), "features");
  assert.equal(parseHomeNavHash("#unknown"), null);
});

test("resolveHomeNavKey switches across anchor sections", () => {
  const sections = [{ key: "features", top: 960 }];

  assert.equal(
    resolveHomeNavKey({ scrollY: 0, viewportHeight: 900, docHeight: 3600, sections }),
    "home",
  );
  assert.equal(
    resolveHomeNavKey({ scrollY: 960 - 64, viewportHeight: 900, docHeight: 3600, sections }),
    "features",
  );
});

test("Header.astro wires desktop and drawer nav keys", () => {
  const headerSrc = readFileSync(
    new URL("../src/components/Header.astro", import.meta.url),
    "utf8",
  );
  assert.match(headerSrc, /data-nav-key="home"/);
  assert.match(headerSrc, /data-nav-key="features"/);
  assert.match(headerSrc, /resolveHomeNavKey/);
});
