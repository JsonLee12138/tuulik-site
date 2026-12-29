import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { en } from "../src/i18n/en.ts";
import { ja } from "../src/i18n/ja.ts";
import { ko } from "../src/i18n/ko.ts";
import { PRICING_BY_CURRENCY } from "../src/i18n/pricing-data.ts";
import { enPricing } from "../src/i18n/pricing/en.ts";
import { jaPricing } from "../src/i18n/pricing/ja.ts";
import { koPricing } from "../src/i18n/pricing/ko.ts";
import { zhPricing } from "../src/i18n/pricing/zh.ts";
import { zh } from "../src/i18n/zh.ts";

const LOCALES = { en, zh, ja, ko };
const PRICING_LOCALES = { en: enPricing, zh: zhPricing, ja: jaPricing, ko: koPricing };

const FORBIDDEN_INTERNAL_COSTS = ["¥0.40", "¥4.50", "$1.50"];

const BANNED_EN_CLICHES = [
  /\bdelve\b/i,
  /\btapestry\b/i,
  /\bseamless(?:ly)?\b/i,
  /\brobust\b/i,
  /\bsynerg(?:y|ies|istic)\b/i,
  /\bflywheel\b/i,
  /\b10x\b/i,
  /\bgame[- ]chang(?:er|ing)\b/i,
  /\bmoreover\b/i,
  /\bfurthermore\b/i,
  /\bmove the needle\b/i,
  /\bdouble down\b/i,
  /\bunlock(?:s|ed|ing)?\b/i,
  /\becosystem\b/i,
  /\bleverag(?:e|es|ed|ing)\b/i,
];

function collectStringLeaves(node, path = "", out = []) {
  if (typeof node === "string") {
    out.push({ path, value: node });
    return out;
  }
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i += 1) {
      collectStringLeaves(node[i], `${path}[${i}]`, out);
    }
    return out;
  }
  if (node && typeof node === "object") {
    for (const [key, val] of Object.entries(node)) {
      collectStringLeaves(val, path ? `${path}.${key}` : key, out);
    }
  }
  return out;
}

function readRepoFile(relativePath) {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

function assertNonEmptyString(value, label) {
  assert.equal(typeof value, "string", `${label} must be a string`);
  assert.ok(value.trim().length > 0, `${label} must be non-empty`);
}

test("4-locale SEO, Privacy Policy, Pricing, Refund, and Sponsor metadata fields are valid", () => {
  for (const [locale, copy] of Object.entries(LOCALES)) {
    assertNonEmptyString(copy.meta.homeTitle, `${locale}.meta.homeTitle`);
    assertNonEmptyString(copy.meta.privacyTitle, `${locale}.meta.privacyTitle`);
    assertNonEmptyString(copy.meta.termsTitle, `${locale}.meta.termsTitle`);
    assertNonEmptyString(copy.meta.refundTitle, `${locale}.meta.refundTitle`);
    assertNonEmptyString(copy.meta.sponsorTitle, `${locale}.meta.sponsorTitle`);
    assertNonEmptyString(copy.meta.downloadTitle, `${locale}.meta.downloadTitle`);
    assertNonEmptyString(copy.meta.changelogTitle, `${locale}.meta.changelogTitle`);
    assertNonEmptyString(copy.nav.pricing, `${locale}.nav.pricing`);
    assertNonEmptyString(copy.footer.links.pricing, `${locale}.footer.links.pricing`);
    assertNonEmptyString(copy.footer.links.refund, `${locale}.footer.links.refund`);
    assertNonEmptyString(copy.footer.links.sponsor, `${locale}.footer.links.sponsor`);
    assertNonEmptyString(copy.footer.morNotice, `${locale}.footer.morNotice`);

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
    assert.ok(
      privacyJson.includes("https://www.paddle.com/legal/privacy"),
      `${locale} privacy policy must link to Paddle Privacy Policy`,
    );

    const termsJson = JSON.stringify(copy.termsPage);
    assert.ok(termsJson.includes("Junsong Li"), `${locale} terms must name operator Junsong Li`);
    assert.ok(termsJson.includes("Paddle.com"), `${locale} terms must disclose Paddle.com`);
    assert.ok(
      termsJson.includes("Merchant of Record"),
      `${locale} terms must disclose Merchant of Record`,
    );
    assert.ok(
      termsJson.includes("https://www.paddle.com/legal/terms"),
      `${locale} terms must link to Paddle Buyer Terms`,
    );

    const refundJson = JSON.stringify(copy.refundPage);
    assert.ok(refundJson.includes("14"), `${locale} refund policy must mention 14-day window`);
    assert.ok(
      refundJson.includes("https://www.paddle.com/legal/terms"),
      `${locale} refund policy must link to Paddle Buyer Terms`,
    );

    const sponsorJson = JSON.stringify(copy.sponsorPage);
    assert.ok(sponsorJson.includes("Paddle"), `${locale} sponsor page must separate from Paddle`);

    const downloadJson = JSON.stringify(copy.downloadPage);
    assert.equal(
      downloadJson.includes("ko-fi.com"),
      false,
      `${locale} downloadPage copy must not contain ko-fi.com`,
    );
    assert.equal(
      downloadJson.includes("wechat-reward.jpg"),
      false,
      `${locale} downloadPage copy must not contain wechat-reward.jpg`,
    );
    if (locale !== "zh") {
      assert.equal(
        downloadJson.includes("Alipay"),
        false,
        `${locale} downloadPage copy must not mention Alipay`,
      );
      assert.equal(
        downloadJson.includes("CNY"),
        false,
        `${locale} downloadPage copy must not mention CNY`,
      );
      assert.equal(
        downloadJson.includes("支付宝"),
        false,
        `${locale} downloadPage copy must not mention 支付宝`,
      );
    }
  }

  for (const code of ["USD", "EUR", "GBP", "JPY", "KRW"]) {
    assert.equal(
      PRICING_BY_CURRENCY[code].taxMode,
      "exclusive",
      `${code} must use taxMode: "exclusive"`,
    );
  }
  assert.equal(
    PRICING_BY_CURRENCY.CNY.taxMode,
    "inclusive",
    'CNY must use taxMode: "inclusive" (final paid amount)',
  );

  for (const [label, obj] of [
    ["en", en],
    ["enPricing", enPricing],
  ]) {
    for (const { path, value } of collectStringLeaves(obj)) {
      for (const pattern of BANNED_EN_CLICHES) {
        assert.equal(
          pattern.test(value),
          false,
          `Banned AI cliché ${pattern} found in ${label}.${path}: ${JSON.stringify(value)}`,
        );
      }
    }
  }

  for (const [locale, pricing] of Object.entries(PRICING_LOCALES)) {
    assertNonEmptyString(pricing.meta.title, `${locale}.pricing.meta.title`);
    assertNonEmptyString(pricing.meta.description, `${locale}.pricing.meta.description`);
    assert.ok(pricing.faq.items.length >= 4, `${locale}.pricing.faq.items >= 4`);
    const serialized = JSON.stringify(pricing);
    for (const cost of FORBIDDEN_INTERNAL_COSTS) {
      assert.equal(
        serialized.includes(cost),
        false,
        `${locale} pricing must not expose internal cost cap ${cost}`,
      );
    }
    if (locale !== "zh") {
      assert.equal(
        serialized.includes("Alipay"),
        false,
        `${locale} pricing must not mention Alipay`,
      );
      assert.equal(serialized.includes("CNY"), false, `${locale} pricing must not mention CNY`);
      assert.equal(
        serialized.includes("支付宝"),
        false,
        `${locale} pricing must not mention 支付宝`,
      );
    }
  }
});

test("Source invariants enforce navigation, Paddle compliance, and SupportSection removal", () => {
  assert.equal(
    existsSync(new URL("../src/components/SupportSection.astro", import.meta.url)),
    false,
    "SupportSection.astro must be removed",
  );

  const header = readRepoFile("src/components/Header.astro");
  assert.ok(header.includes("localePath(locale, 'pricing')"), "Header.astro must link to pricing");
  assert.ok(header.includes("isComplianceRoute"), "Header.astro must guard compliance routes");
  assert.ok(
    header.includes("showSponsorIcon"),
    "Header.astro must hide sponsor coffee icon on compliance routes",
  );
  assert.equal(header.includes("ko-fi.com"), false, "Header.astro must not link directly to ko-fi");
  assert.equal(
    header.includes("wechat-reward.jpg"),
    false,
    "Header.astro must not reference wechat-reward.jpg",
  );

  const footer = readRepoFile("src/components/Footer.astro");
  assert.ok(footer.includes("localePath(locale, 'pricing')"), "Footer.astro must link to pricing");
  assert.ok(footer.includes("localePath(locale, 'privacy')"), "Footer.astro must link to privacy");
  assert.ok(footer.includes("localePath(locale, 'terms')"), "Footer.astro must link to terms");
  assert.ok(footer.includes("localePath(locale, 'refund')"), "Footer.astro must link to refund");
  assert.ok(footer.includes("localePath(locale, 'sponsor')"), "Footer.astro must link to sponsor");

  const baseLayout = readRepoFile("src/layouts/BaseLayout.astro");
  assert.ok(
    baseLayout.includes("skipAutoLocaleRedirect"),
    "BaseLayout.astro must skip auto-locale redirect for English compliance/pricing routes",
  );
  assert.ok(
    baseLayout.includes("paddle/i"),
    "BaseLayout.astro must exempt Paddle UA from auto-locale redirect",
  );
  assert.ok(
    baseLayout.includes('"@type": "AggregateOffer"'),
    "BaseLayout.astro must include AggregateOffer for Tuulik Cloud AI",
  );
  assert.equal(
    /tax[- ]?inclusive/i.test(baseLayout),
    false,
    "BaseLayout.astro must not label overseas subscription as tax-inclusive",
  );

  const landing = readRepoFile("src/components/LandingPage.astro");
  assert.equal(
    landing.includes("SupportSection"),
    false,
    "LandingPage must not reference SupportSection",
  );
  const download = readRepoFile("src/components/DownloadPage.astro");
  assert.equal(
    download.includes("SupportSection"),
    false,
    "DownloadPage must not reference SupportSection",
  );
  assert.equal(download.includes("ko-fi.com"), false, "DownloadPage must not contain ko-fi.com");
  assert.equal(
    download.includes("wechat-reward.jpg"),
    false,
    "DownloadPage must not contain wechat-reward.jpg",
  );
  const downloadCenter = readRepoFile("src/components/DownloadCenter.tsx");
  assert.equal(
    downloadCenter.includes("SupportSection"),
    false,
    "DownloadCenter must not reference SupportSection",
  );
  assert.equal(
    downloadCenter.includes("ko-fi.com"),
    false,
    "DownloadCenter must not contain ko-fi.com",
  );
  assert.equal(
    downloadCenter.includes("wechat-reward.jpg"),
    false,
    "DownloadCenter must not contain wechat-reward.jpg",
  );
});

test("Built dist/ outputs enforce Paddle compliance, Google Limited Use, sponsorship isolation, and non-zh hygiene", () => {
  const builtDir = existsSync(new URL("../dist/client/index.html", import.meta.url))
    ? "dist/client"
    : null;
  if (!builtDir) return;

  const llms = readRepoFile(`${builtDir}/llms.txt`);
  assert.ok(llms.startsWith("# Tuulik"), "llms.txt must start with # Tuulik");
  assert.ok(llms.includes("Sentry"), "llms.txt must disclose Sentry diagnostics");
  assert.ok(llms.includes("Paddle.com"), "llms.txt must mention Paddle.com");
  assert.ok(llms.includes("/pricing/"), "llms.txt must list /pricing/");
  assert.ok(llms.includes("/refund/"), "llms.txt must list /refund/");
  assert.ok(llms.includes("/sponsor/"), "llms.txt must list /sponsor/");
  assert.ok(llms.includes("/ja/"), "llms.txt must list /ja/");
  assert.ok(llms.includes("/ko/"), "llms.txt must list /ko/");
  assert.equal(llms.includes("Alipay"), false, "llms.txt must not mention Alipay");
  assert.equal(llms.includes("CNY"), false, "llms.txt must not mention CNY");
  assert.equal(llms.includes("支付宝"), false, "llms.txt must not mention 支付宝");
  assert.equal(
    /tax[- ]?inclusive/i.test(llms),
    false,
    "llms.txt must not label overseas plans as tax-inclusive",
  );
  assert.ok(
    llms.includes("calculated and added at checkout"),
    "llms.txt must disclose tax-exclusive checkout calculation",
  );
  assert.equal(
    /managed ai service \(planned\)/i.test(llms),
    false,
    "llms.txt must not label Managed AI as Planned",
  );

  const sitemap = readRepoFile(`${builtDir}/sitemap.xml`);
  for (const route of [
    "/pricing/",
    "/privacy/",
    "/terms/",
    "/refund/",
    "/sponsor/",
    "/zh/",
    "/ja/",
    "/ko/",
  ]) {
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

  const enHome = readRepoFile(`${builtDir}/index.html`);
  assert.ok(
    enHome.includes('"@type":"SoftwareApplication"'),
    "index.html must emit SoftwareApplication JSON-LD",
  );
  assert.ok(
    enHome.includes('"@type":"AggregateOffer"'),
    "index.html must emit AggregateOffer JSON-LD",
  );
  assert.ok(enHome.includes('"@type":"FAQPage"'), "index.html must emit FAQPage JSON-LD");
  assert.ok(enHome.includes('href="/privacy/"'), "index.html must link to /privacy/");
  assert.ok(enHome.includes('href="/terms/"'), "index.html must link to /terms/");
  assert.ok(enHome.includes('href="/refund/"'), "index.html must link to /refund/");
  assert.ok(enHome.includes('href="/pricing/"'), "index.html must link to /pricing/");
  assert.ok(enHome.includes("/logo-128.png"), "index.html must render Tuulik logo");
  assert.ok(enHome.includes("/og-image.png"), "index.html must reference /og-image.png");

  for (const prefix of ["", "zh/", "ja/", "ko/"]) {
    // Commercial, landing, and legal prerendered pages must NEVER contain donation/reward links
    // (/download/ is dynamically SSR'd from R2 and guarded via source/i18n checks above)
    for (const slug of ["", "pricing/", "terms/", "privacy/", "refund/"]) {
      const htmlPath = `${builtDir}/${prefix}${slug}index.html`;
      assert.equal(
        existsSync(new URL(`../${htmlPath}`, import.meta.url)),
        true,
        `${htmlPath} must exist`,
      );
      const html = readRepoFile(htmlPath);
      assert.equal(html.includes("ko-fi.com"), false, `${htmlPath} must not contain ko-fi.com`);
      assert.equal(
        html.includes("wechat-reward.jpg"),
        false,
        `${htmlPath} must not contain wechat-reward.jpg`,
      );
      for (const cost of FORBIDDEN_INTERNAL_COSTS) {
        assert.equal(html.includes(cost), false, `${htmlPath} must not leak internal cost ${cost}`);
      }
    }

    // Separate /sponsor/ page checks (SSR is single-track global Ko-fi; WeChat renders client-side for CN)
    const sponsorPath = `${builtDir}/${prefix}sponsor/index.html`;
    assert.equal(
      existsSync(new URL(`../${sponsorPath}`, import.meta.url)),
      true,
      `${sponsorPath} must exist`,
    );
    const sponsorHtml = readRepoFile(sponsorPath);
    assert.ok(sponsorHtml.includes("Paddle"), `${sponsorPath} must state separation from Paddle`);
    assert.ok(
      sponsorHtml.includes("W0Q82DCADL"),
      `${sponsorPath} must include Tuulik Ko-fi post URL`,
    );
    assert.equal(
      sponsorHtml.includes("Meet-ruum"),
      false,
      `${sponsorPath} must not link to Ruum Ko-fi post`,
    );
    assert.equal(
      sponsorHtml.includes("wechat-reward.jpg"),
      false,
      `${sponsorPath} static SSR HTML must not include WeChat reward QR`,
    );
    const sponsorVisibleHtml = sponsorHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    assert.equal(
      sponsorVisibleHtml.includes("海外"),
      false,
      `${sponsorPath} visible HTML must not mention 海外`,
    );
    assert.equal(
      sponsorHtml.includes("中国大陆"),
      false,
      `${sponsorPath} must not mention 中国大陆`,
    );
    assert.equal(sponsorHtml.includes("Alipay"), false, `${sponsorPath} must not mention Alipay`);
    assert.equal(
      sponsorVisibleHtml.includes("CNY"),
      false,
      `${sponsorPath} visible HTML must not mention CNY`,
    );
    assert.equal(sponsorHtml.includes("支付宝"), false, `${sponsorPath} must not mention 支付宝`);

    // Home and changelog pages include header coffee icon pointing to /sponsor/
    for (const nonComplianceSlug of ["", "changelog/"]) {
      const ncPath = `${builtDir}/${prefix}${nonComplianceSlug}index.html`;
      if (!existsSync(new URL(`../${ncPath}`, import.meta.url))) continue;
      const ncHtml = readRepoFile(ncPath);
      assert.ok(
        ncHtml.includes("data-header-sponsor"),
        `${ncPath} must include header sponsor coffee icon`,
      );
      assert.ok(
        ncHtml.includes("header-sponsor-tooltip"),
        `${ncPath} must include animated sponsor tooltip`,
      );
      assert.equal(ncHtml.includes("ko-fi.com"), false, `${ncPath} must not contain ko-fi.com`);
      assert.equal(
        ncHtml.includes("wechat-reward.jpg"),
        false,
        `${ncPath} must not contain wechat-reward.jpg`,
      );
    }

    // 16 pricing + legal compliance routes (SSR 100% single-track Paddle, no sponsor icon, no dual-region labels)
    for (const slug of ["pricing", "terms", "privacy", "refund"]) {
      const htmlPath = `${builtDir}/${prefix}${slug}/index.html`;
      const html = readRepoFile(htmlPath);
      assert.ok(html.includes("Paddle.com"), `${htmlPath} must mention Paddle.com`);
      assert.ok(
        html.includes("Merchant of Record"),
        `${htmlPath} must disclose Merchant of Record`,
      );
      assert.equal(
        html.includes("data-header-sponsor"),
        false,
        `${htmlPath} must not render header sponsor coffee icon`,
      );
      assert.equal(
        html.includes("header-sponsor-tooltip"),
        false,
        `${htmlPath} must not render header sponsor tooltip`,
      );
      assert.equal(
        /coming soon/i.test(html),
        false,
        `${htmlPath} must not contain "coming soon" placeholder`,
      );
      assert.equal(html.includes("Alipay"), false, `${htmlPath} must not leak Alipay`);
      assert.equal(html.includes("支付宝"), false, `${htmlPath} must not leak 支付宝`);
      // Strip <script> so head region bootstrap (CNY) and ja JSON-LD featureList ("海外メール") are excluded
      const complianceVisibleHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
      assert.equal(
        complianceVisibleHtml.includes("海外"),
        false,
        `${htmlPath} visible HTML must not leak 海外`,
      );
      assert.equal(html.includes("中国大陆"), false, `${htmlPath} must not leak 中国大陆`);
      assert.equal(html.includes("国内时长卡"), false, `${htmlPath} must not leak 国内时长卡`);

      if (prefix !== "zh/") {
        assert.equal(
          complianceVisibleHtml.includes("CNY"),
          false,
          `${htmlPath} visible HTML must not leak CNY`,
        );
      }
    }

    const termsHtml = readRepoFile(`${builtDir}/${prefix}terms/index.html`);
    assert.ok(termsHtml.includes("Junsong Li"), `${prefix}terms must list operator Junsong Li`);
    assert.ok(
      termsHtml.includes("https://www.paddle.com/legal/terms"),
      `${prefix}terms must link to Paddle Buyer Terms`,
    );

    const privacyHtml = readRepoFile(`${builtDir}/${prefix}privacy/index.html`);
    assert.ok(
      privacyHtml.includes("Google API Services User Data Policy") &&
        privacyHtml.includes("Limited Use"),
      `${prefix}privacy must preserve Google Limited Use disclosure`,
    );
    assert.ok(
      privacyHtml.includes("https://mail.google.com/"),
      `${prefix}privacy must disclose mail.google.com scope`,
    );
    assert.ok(privacyHtml.includes("Sentry"), `${prefix}privacy must disclose Sentry diagnostics`);
    assert.ok(
      privacyHtml.includes("https://www.paddle.com/legal/privacy"),
      `${prefix}privacy must link to Paddle Privacy Policy`,
    );

    const refundHtml = readRepoFile(`${builtDir}/${prefix}refund/index.html`);
    assert.ok(refundHtml.includes("14"), `${prefix}refund must specify 14-day refund policy`);
    assert.ok(
      refundHtml.includes("https://www.paddle.com/legal/terms"),
      `${prefix}refund must link to Paddle Buyer Terms`,
    );

    const pricingHtml = readRepoFile(`${builtDir}/${prefix}pricing/index.html`);
    assert.equal(
      pricingHtml.includes('role="tablist"'),
      false,
      `${prefix}pricing must not render a manual currency switcher`,
    );
    assert.ok(pricingHtml.includes("$4.99"), `${prefix}pricing SSR must default to $4.99`);
    assert.ok(pricingHtml.includes("$39.99"), `${prefix}pricing SSR must default to $39.99`);

    if (prefix === "") {
      assert.ok(
        /plus applicable tax/i.test(pricingHtml),
        "pricing/index.html must state plus applicable tax",
      );
      assert.ok(
        /calculated and added at checkout/i.test(termsHtml),
        "terms/index.html must state tax calculated and added at checkout",
      );
    }

    if (prefix === "zh/") {
      assert.equal(
        pricingHtml.includes("标价均为含税"),
        false,
        "zh/pricing must not claim all prices are tax-inclusive",
      );
      assert.equal(
        termsHtml.includes("全部价格均为含税"),
        false,
        "zh/terms must not claim all prices are tax-inclusive",
      );
      assert.ok(
        pricingHtml.includes("税外加") || pricingHtml.includes("不含税"),
        "zh/pricing must disclose overseas tax-exclusive billing",
      );
      assert.ok(
        termsHtml.includes("不含税") || termsHtml.includes("Tax-exclusive"),
        "zh/terms must disclose overseas tax-exclusive billing",
      );
    } else {
      assert.equal(
        /tax[- ]?inclusive/i.test(pricingHtml) ||
          pricingHtml.includes("税込") ||
          pricingHtml.includes("세금 포함"),
        false,
        `${prefix}pricing must not claim tax-inclusive pricing`,
      );
      assert.equal(
        /tax[- ]?inclusive/i.test(termsHtml) ||
          termsHtml.includes("税込") ||
          termsHtml.includes("세금 포함"),
        false,
        `${prefix}terms must not claim tax-inclusive pricing`,
      );
    }
  }
});
