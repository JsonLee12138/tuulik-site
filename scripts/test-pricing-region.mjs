import assert from "node:assert/strict";
import test from "node:test";
import {
  FALLBACK_CURRENCY,
  currencyToRegion,
  isAutomatedUserAgent,
  isChinaMainlandTimeZone,
  isHkTwMoLanguage,
  mapCountryToCurrency,
  mapTimeZoneToCurrency,
  normalizeCountryCode,
  normalizeCurrencyCode,
  resolveCurrencyFromTimeZone,
  resolvePricingCurrency,
} from "../src/lib/pricing-region.ts";
import { getCnPricingCopy } from "../src/i18n/pricing/cn-overrides.ts";
import { enPricing } from "../src/i18n/pricing/en.ts";
import { jaPricing } from "../src/i18n/pricing/ja.ts";
import { koPricing } from "../src/i18n/pricing/ko.ts";
import { zhPricing } from "../src/i18n/pricing/zh.ts";

test("normalizeCountryCode filters empty, malformed, and sentinel codes", () => {
  assert.equal(normalizeCountryCode("cn"), "CN");
  assert.equal(normalizeCountryCode(" us "), "US");
  assert.equal(normalizeCountryCode("JP"), "JP");
  assert.equal(normalizeCountryCode("XX"), null);
  assert.equal(normalizeCountryCode("T1"), null);
  assert.equal(normalizeCountryCode("USA"), null);
  assert.equal(normalizeCountryCode(""), null);
  assert.equal(normalizeCountryCode(null), null);
  assert.equal(normalizeCountryCode(123), null);
});

test("isChinaMainlandTimeZone and isHkTwMoLanguage handle UTC+8 protection accurately", () => {
  assert.equal(isChinaMainlandTimeZone("Asia/Shanghai"), true);
  assert.equal(isChinaMainlandTimeZone("Asia/Urumqi"), true);
  assert.equal(isChinaMainlandTimeZone("Asia/Hong_Kong"), false);
  assert.equal(isChinaMainlandTimeZone("Asia/Taipei"), false);

  assert.equal(isHkTwMoLanguage(["zh-TW", "en-US"]), true);
  assert.equal(isHkTwMoLanguage(["zh-HK"]), true);
  assert.equal(isHkTwMoLanguage(["zh-Hant-TW"]), true);
  assert.equal(isHkTwMoLanguage(["zh-MO"]), true);
  assert.equal(isHkTwMoLanguage(["zh-CN", "zh-TW"]), false);
  assert.equal(isHkTwMoLanguage(["zh-Hans", "en"]), false);
  assert.equal(isHkTwMoLanguage(["en-US"]), false);
});

test("mapCountryToCurrency maps all supported markets and defaults others to USD", () => {
  assert.equal(mapCountryToCurrency("CN"), "CNY");
  assert.equal(mapCountryToCurrency("JP"), "JPY");
  assert.equal(mapCountryToCurrency("KR"), "KRW");
  assert.equal(mapCountryToCurrency("GB"), "GBP");
  assert.equal(mapCountryToCurrency("DE"), "EUR");
  assert.equal(mapCountryToCurrency("FR"), "EUR");
  assert.equal(mapCountryToCurrency("US"), "USD");
  assert.equal(mapCountryToCurrency("SG"), "USD");
  assert.equal(mapCountryToCurrency("XX"), null);
});

test("mapTimeZoneToCurrency maps major timezones and leaves unmapped ones null", () => {
  assert.equal(mapTimeZoneToCurrency("Asia/Shanghai"), "CNY");
  assert.equal(mapTimeZoneToCurrency("Asia/Tokyo"), "JPY");
  assert.equal(mapTimeZoneToCurrency("Asia/Seoul"), "KRW");
  assert.equal(mapTimeZoneToCurrency("Europe/London"), "GBP");
  assert.equal(mapTimeZoneToCurrency("Europe/Berlin"), "EUR");
  assert.equal(mapTimeZoneToCurrency("America/New_York"), "USD");
  assert.equal(mapTimeZoneToCurrency("America/Indiana/Indianapolis"), "USD");
  assert.equal(mapTimeZoneToCurrency("Asia/Singapore"), null);
  assert.equal(mapTimeZoneToCurrency("UTC"), null);
});

test("resolveCurrencyFromTimeZone guards HK/TW/MO users against Asia/Shanghai mapping", () => {
  assert.equal(resolveCurrencyFromTimeZone("Asia/Shanghai", ["zh-CN"]), "CNY");
  assert.equal(resolveCurrencyFromTimeZone("Asia/Shanghai", ["en-US"]), "CNY");
  assert.equal(resolveCurrencyFromTimeZone("Asia/Shanghai", ["zh-TW"]), null);
  assert.equal(resolveCurrencyFromTimeZone("Asia/Shanghai", ["zh-HK", "en-US"]), null);
  assert.equal(resolveCurrencyFromTimeZone("Asia/Shanghai", ["zh-Hant"]), null);
  assert.equal(resolveCurrencyFromTimeZone("Asia/Tokyo", ["zh-TW"]), "JPY");
});

test("resolvePricingCurrency prefers timezone over VPN IP and falls back to IP then USD", () => {
  assert.equal(
    resolvePricingCurrency({ timeZone: "Asia/Shanghai", ipCountry: "US", languages: ["zh-CN"] }),
    "CNY",
  );
  assert.equal(
    resolvePricingCurrency({ timeZone: "Asia/Tokyo", ipCountry: "US", languages: ["ja-JP"] }),
    "JPY",
  );
  assert.equal(
    resolvePricingCurrency({ timeZone: "Asia/Seoul", ipCountry: "DE", languages: ["ko-KR"] }),
    "KRW",
  );
  assert.equal(
    resolvePricingCurrency({ timeZone: "Europe/London", ipCountry: "US", languages: ["en-GB"] }),
    "GBP",
  );
  assert.equal(
    resolvePricingCurrency({ timeZone: "Europe/Paris", ipCountry: "US", languages: ["fr-FR"] }),
    "EUR",
  );
  assert.equal(
    resolvePricingCurrency({ timeZone: "America/Los_Angeles", ipCountry: "CN", languages: ["en"] }),
    "USD",
  );
  // Traditional Chinese Windows user on UTC+8 falls back to IP country (TW/HK -> USD, not CNY)
  assert.equal(
    resolvePricingCurrency({ timeZone: "Asia/Shanghai", ipCountry: "TW", languages: ["zh-TW"] }),
    "USD",
  );
  // Unmapped timezone falls back to Cloudflare edge IP country
  assert.equal(
    resolvePricingCurrency({ timeZone: "UTC", ipCountry: "JP", languages: ["en-US"] }),
    "JPY",
  );
  assert.equal(
    resolvePricingCurrency({ timeZone: "Asia/Singapore", ipCountry: "GB", languages: ["en-SG"] }),
    "GBP",
  );
  assert.equal(
    resolvePricingCurrency({ timeZone: "Europe/Zurich", ipCountry: "DE", languages: ["de-CH"] }),
    "EUR",
  );
  // Missing / invalid inputs fall back to USD
  assert.equal(resolvePricingCurrency({}), FALLBACK_CURRENCY);
  assert.equal(resolvePricingCurrency({ timeZone: "UTC", ipCountry: "XX" }), FALLBACK_CURRENCY);
});

test("isAutomatedUserAgent catches crawlers, headless browsers, webdriver, and Paddle", () => {
  assert.equal(isAutomatedUserAgent("PaddleBot/1.0"), true);
  assert.equal(isAutomatedUserAgent("Mozilla/5.0 HeadlessChrome/120.0"), true);
  assert.equal(isAutomatedUserAgent("Chrome-Lighthouse"), true);
  assert.equal(isAutomatedUserAgent("Mozilla/5.0 Googlebot/2.1"), true);
  assert.equal(isAutomatedUserAgent("Mozilla/5.0 Chrome/130.0", true), true);
  assert.equal(
    isAutomatedUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15", false),
    false,
  );
});

test("currencyToRegion and normalizeCurrencyCode map valid currencies cleanly", () => {
  assert.equal(currencyToRegion("CNY"), "cn");
  assert.equal(currencyToRegion("USD"), "global");
  assert.equal(currencyToRegion("EUR"), "global");
  assert.equal(currencyToRegion("JPY"), "global");
  assert.equal(currencyToRegion("KRW"), "global");
  assert.equal(currencyToRegion("GBP"), "global");

  assert.equal(normalizeCurrencyCode("cny"), "CNY");
  assert.equal(normalizeCurrencyCode(" USD "), "USD");
  assert.equal(normalizeCurrencyCode("AUD"), null);
  assert.equal(normalizeCurrencyCode(null), null);
});

test("getCnPricingCopy provides single-track Alipay copy with zero cross-region labels", () => {
  const cases = [
    ["zh", zhPricing],
    ["en", enPricing],
    ["ja", jaPricing],
    ["ko", koPricing],
  ];
  for (const [locale, base] of cases) {
    const cnCopy = getCnPricingCopy(locale, base);
    const serialized = JSON.stringify(cnCopy);
    assert.equal(serialized.includes("海外"), false, `${locale} CN copy must not mention 海外`);
    assert.equal(
      serialized.includes("中国大陆"),
      false,
      `${locale} CN copy must not mention 中国大陆`,
    );
    assert.equal(serialized.includes("国内"), false, `${locale} CN copy must not mention 国内`);
    assert.equal(serialized.includes("Paddle"), false, `${locale} CN copy must not mention Paddle`);
    assert.equal(cnCopy.morBox.linksLabel.paddleTerms, "");
  }
});
