import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { en } from "../src/i18n/en.ts";
import { ja } from "../src/i18n/ja.ts";
import { ko } from "../src/i18n/ko.ts";
import { zh } from "../src/i18n/zh.ts";

const LOCALES = { en, zh, ja, ko };

function readRepoFile(relativePath) {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

function assertNonEmptyString(value, label) {
  assert.equal(typeof value, "string", `${label} must be a string`);
  assert.ok(value.trim().length > 0, `${label} must be non-empty`);
}

test("4-locale SEO, Privacy Policy, and business-model metadata fields are valid", () => {
  for (const [locale, copy] of Object.entries(LOCALES)) {
    assertNonEmptyString(copy.meta.homeTitle, `${locale}.meta.homeTitle`);
    assertNonEmptyString(copy.meta.privacyTitle, `${locale}.meta.privacyTitle`);
    assertNonEmptyString(copy.meta.termsTitle, `${locale}.meta.termsTitle`);
    assertNonEmptyString(copy.meta.downloadTitle, `${locale}.meta.downloadTitle`);
    assertNonEmptyString(copy.meta.changelogTitle, `${locale}.meta.changelogTitle`);
    assert.ok(copy.privacyPage.sections.length >= 6, `${locale} privacy sections >= 6`);
    const privacyJson = JSON.stringify(copy.privacyPage);
    assert.ok(
      privacyJson.includes("Sentry"),
      `${locale} privacy policy must disclose Sentry diagnostics`,
    );
    assert.ok(
      privacyJson.includes("https://mail.google.com/"),
      `${locale} privacy policy must disclose mail.google.com scope`,
    );
  }
});

test("Built dist/ outputs include llms.txt, 4-locale sitemap, FAQPage JSON-LD, redirects, and Google Limited Use disclosure", () => {
  const builtDir = existsSync(new URL("../dist/client/index.html", import.meta.url))
    ? "dist/client"
    : null;
  if (!builtDir) return;

  const llms = readRepoFile(`${builtDir}/llms.txt`);
  assert.ok(llms.startsWith("# Tuulik"), "llms.txt must start with # Tuulik");
  assert.ok(llms.includes("Sentry"), "llms.txt must disclose Sentry diagnostics");
  assert.ok(llms.includes("/ja/"), "llms.txt must list /ja/");
  assert.ok(llms.includes("/ko/"), "llms.txt must list /ko/");

  const sitemap = readRepoFile(`${builtDir}/sitemap.xml`);
  for (const route of ["/privacy/", "/terms/", "/zh/", "/ja/", "/ko/"]) {
    assert.ok(
      sitemap.includes(`https://tuulik.jsonlee12138.com${route}`),
      `sitemap must include ${route}`,
    );
  }
  assert.ok(!sitemap.includes("/demo/"), "sitemap must not include /demo/");

  assert.ok(
    existsSync(new URL(`../${builtDir}/_redirects`, import.meta.url)),
    "dist/client/_redirects must exist",
  );
  const redirects = readRepoFile(`${builtDir}/_redirects`);
  assert.ok(redirects.includes("/demo / 301"), "_redirects must redirect /demo to / with 301");

  const enPrivacy = readRepoFile(`${builtDir}/privacy/index.html`);
  assert.ok(
    enPrivacy.includes("Google API Services User Data Policy") && enPrivacy.includes("Limited Use"),
    "privacy/index.html must include Google API Services User Data Policy Limited Use disclosure",
  );
  assert.ok(
    enPrivacy.includes("https://mail.google.com/"),
    "privacy/index.html must disclose mail.google.com scope",
  );
  assert.ok(enPrivacy.includes("Sentry"), "privacy/index.html must disclose Sentry diagnostics");

  const enHome = readRepoFile(`${builtDir}/index.html`);
  assert.ok(
    enHome.includes('"@type":"SoftwareApplication"'),
    "index.html must emit SoftwareApplication JSON-LD",
  );
  assert.ok(enHome.includes('"@type":"FAQPage"'), "index.html must emit FAQPage JSON-LD");
  assert.ok(enHome.includes('href="/privacy/"'), "index.html must link to /privacy/");
  assert.ok(enHome.includes('href="/terms/"'), "index.html must link to /terms/");
  assert.ok(enHome.includes("/logo-128.png"), "index.html must render Tuulik logo");
  assert.ok(enHome.includes("/og-image.png"), "index.html must reference /og-image.png");

  const zhHome = readRepoFile(`${builtDir}/zh/index.html`);
  assert.ok(
    zhHome.includes("wechat-reward.jpg") || zhHome.includes("data-wechat-open"),
    "zh/index.html must include WeChat reward QR or dialog trigger",
  );

  assert.ok(existsSync(new URL(`../${builtDir}/ja/index.html`, import.meta.url)));
  assert.ok(existsSync(new URL(`../${builtDir}/ko/index.html`, import.meta.url)));
});
