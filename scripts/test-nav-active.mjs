import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { HOME_NAV_SECTIONS, parseHomeNavHash, resolveHomeNavKey } from "../src/lib/nav-active.ts";

test("HOME_NAV_SECTIONS exposes capabilities and safety in document order", () => {
  assert.deepEqual(HOME_NAV_SECTIONS, ["capabilities", "safety"]);
});

test("parseHomeNavHash resolves #capabilities and #safety and ignores other hashes", () => {
  assert.equal(parseHomeNavHash("#capabilities"), "capabilities");
  assert.equal(parseHomeNavHash("#SAFETY"), "safety");
  assert.equal(parseHomeNavHash("#unknown"), null);
});

test("resolveHomeNavKey switches across anchor sections", () => {
  const sections = [
    { key: "capabilities", top: 960 },
    { key: "safety", top: 2400 },
  ];

  assert.equal(
    resolveHomeNavKey({ scrollY: 0, viewportHeight: 900, docHeight: 3600, sections }),
    "home",
  );
  assert.equal(
    resolveHomeNavKey({ scrollY: 960 - 64, viewportHeight: 900, docHeight: 3600, sections }),
    "capabilities",
  );
  assert.equal(
    resolveHomeNavKey({ scrollY: 2400 - 64, viewportHeight: 900, docHeight: 3600, sections }),
    "safety",
  );
});

test("Header.astro wires desktop and drawer nav keys", () => {
  const headerSrc = readFileSync(
    new URL("../src/components/Header.astro", import.meta.url),
    "utf8",
  );
  assert.match(headerSrc, /data-nav-key="home"/);
  assert.match(headerSrc, /data-nav-key="capabilities"/);
  assert.match(headerSrc, /data-nav-key="safety"/);
  assert.match(headerSrc, /resolveHomeNavKey/);
});
