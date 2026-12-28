import { useEffect, useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import type { Locale } from "../i18n/types";
import { PRICING_BY_CURRENCY, type PricingCurrencyCode } from "../i18n/pricing-data";
import type { PricingCopy } from "../i18n/pricing";
import {
  FALLBACK_CURRENCY,
  isAutomatedUserAgent,
  normalizeCountryCode,
  resolveCurrencyFromTimeZone,
  resolvePricingCurrency,
} from "../lib/pricing-region";

interface PricingTiersProps {
  locale: Locale;
  copy: PricingCopy;
  downloadHref: string;
}

const REGION_CACHE_KEY = "tuulik-region-country-v1";
const REGION_FETCH_TIMEOUT_MS = 2000;

function readBrowserTimeZone(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    return null;
  }
}

function readBrowserLanguages(): readonly string[] {
  if (typeof navigator === "undefined") {
    return [];
  }
  if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
    return navigator.languages;
  }
  return navigator.language ? [navigator.language] : [];
}

function readCachedCountry(): { hit: boolean; country: string | null } {
  try {
    const raw = window.sessionStorage.getItem(REGION_CACHE_KEY);
    if (!raw) {
      return { hit: false, country: null };
    }
    const parsed = JSON.parse(raw) as { country?: unknown } | null;
    if (parsed && typeof parsed === "object" && "country" in parsed) {
      return { hit: true, country: normalizeCountryCode(parsed.country) };
    }
  } catch {
    // Ignore storage access or parse errors
  }
  return { hit: false, country: null };
}

function writeCachedCountry(country: string | null): void {
  try {
    window.sessionStorage.setItem(REGION_CACHE_KEY, JSON.stringify({ country }));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export default function PricingTiers({ locale, copy, downloadHref }: PricingTiersProps) {
  const [currency, setCurrency] = useState<PricingCurrencyCode>(FALLBACK_CURRENCY);

  useEffect(() => {
    if (isAutomatedUserAgent(navigator.userAgent, navigator.webdriver)) {
      return;
    }

    const timeZone = readBrowserTimeZone();
    const languages = readBrowserLanguages();
    const tzCurrency = resolveCurrencyFromTimeZone(timeZone, languages);

    if (tzCurrency !== null) {
      setCurrency(tzCurrency);
      return;
    }

    const cached = readCachedCountry();
    if (cached.hit) {
      setCurrency(resolvePricingCurrency({ ipCountry: cached.country, timeZone, languages }));
      return;
    }

    let mounted = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REGION_FETCH_TIMEOUT_MS);

    fetch("/api/region.json", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Region endpoint returned ${response.status}`);
        }
        const payload = (await response.json()) as { country?: unknown } | null;
        return normalizeCountryCode(payload?.country);
      })
      .then((country) => {
        writeCachedCountry(country);
        if (mounted) {
          setCurrency(resolvePricingCurrency({ ipCountry: country, timeZone, languages }));
        }
      })
      .catch(() => {
        if (mounted) {
          setCurrency(resolvePricingCurrency({ ipCountry: null, timeZone, languages }));
        }
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      mounted = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const activeConfig = PRICING_BY_CURRENCY[currency];
  const isSubscription = activeConfig.billingModel === "subscription";
  const isTaxExclusive = activeConfig.taxMode === "exclusive";
  const taxBadge = isTaxExclusive
    ? copy.currencySelector.taxExclusiveBadge
    : copy.currencySelector.taxFinalBadge;
  const taxNote = isTaxExclusive
    ? copy.proSection.taxNoteExclusive
    : copy.proSection.taxNoteInclusive;
  const regionNote =
    activeConfig.channel === "alipay"
      ? copy.currencySelector.alipayHint || copy.currencySelector.autoRegionHint
      : copy.currencySelector.paddleHint;
  const billingDisclosure = isSubscription
    ? copy.proSection.cancelAnytimeNote
    : copy.proSection.noAutoRenewNote;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.4fr] lg:items-stretch">
      {/* Free / Open Source Desktop Card */}
      <article className="card border border-hairline p-6 sm:p-8 flex flex-col justify-between gap-7">
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-safe-soft px-3 py-1 text-[11.5px] font-medium text-safe">
              {copy.freeCard.badge}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink m-0">
              {copy.freeCard.title}
            </h2>
            <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
              <span className="font-mono text-[42px] font-semibold tracking-[-0.03em] text-ink tabular-nums leading-none">
                {`${activeConfig.symbol}0`}
              </span>
              <span className="text-[13px] text-ink-muted">{copy.freeCard.cadence}</span>
            </div>
          </div>

          <p className="text-[14.5px] leading-[1.65] text-ink-secondary m-0">
            {copy.freeCard.description}
          </p>

          <ul className="m-0 list-none p-0 flex flex-col gap-3 pt-4 border-t border-hairline text-[14px] leading-[1.55] text-ink-secondary">
            {copy.freeCard.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-safe mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <a href={downloadHref} className="btn-secondary w-full no-underline">
          <span>{copy.freeCard.cta}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </article>

      {/* Optional Tuulik Cloud AI Card */}
      <article className="card border border-strong bg-elevated p-6 sm:p-8 flex flex-col justify-between gap-7 shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-brand-fill px-3 py-1 text-[11.5px] font-medium text-brand-on">
                {copy.proSection.badge}
              </span>
              <span className="inline-flex items-center rounded-full border border-hairline bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink-secondary">
                {taxBadge}
              </span>
              <span className="inline-flex items-center rounded-full border border-hairline bg-surface px-2.5 py-1 font-mono text-[11.5px] text-ink-secondary">
                {`${activeConfig.regionLabel[locale]} · ${activeConfig.code}`}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <h2 className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.025em] text-ink m-0">
                {copy.proSection.title}
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-ink-secondary m-0">
                {copy.proSection.subtitle}
              </p>
            </div>
          </div>

          {/* Adaptive Plan Grid: 2 columns for overseas subscription, 3 columns for CN one-time pass */}
          <div
            className={`grid gap-3.5 min-h-[168px] ${
              isSubscription ? "sm:grid-cols-2" : "sm:grid-cols-3"
            }`}
          >
            {activeConfig.plans.map((plan) => {
              const isFeatured = Boolean(plan.featured);
              return (
                <div
                  key={plan.key}
                  className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors ${
                    isFeatured ? "border-strong bg-surface shadow-sm" : "border-hairline bg-canvas"
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 min-h-[22px]">
                      <span className="text-[13px] font-semibold text-ink">
                        {copy.proSection.planLabels[plan.key]}
                      </span>
                      {isFeatured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-fill px-2 py-0.5 text-[10.5px] font-medium text-brand-on whitespace-nowrap">
                          <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                          {copy.proSection.recommendedTag}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="font-mono text-[28px] font-semibold tracking-[-0.025em] text-ink tabular-nums leading-tight">
                        {plan.price}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-ink-muted">
                        <span>
                          {isSubscription
                            ? copy.proSection.subscriptionTag
                            : copy.proSection.oneTimeTag}
                        </span>
                        {plan.savingsPercent && (
                          <span className="rounded-full bg-safe-soft px-2 py-0.5 text-[10.5px] font-semibold text-safe tabular-nums">
                            {copy.proSection.savePrefix} {plan.savingsPercent}%
                          </span>
                        )}
                      </div>
                      {plan.perMonth && (
                        <div className="font-mono text-[12px] font-medium text-ink-secondary tabular-nums pt-0.5">
                          ≈ {plan.perMonth}
                          {copy.proSection.perMonthSuffix}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-[12.5px] leading-[1.55] text-ink-secondary m-0">
                    {copy.proSection.planNotes[plan.key]}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-[12.5px] leading-[1.6] text-ink-secondary flex flex-wrap items-center gap-2">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-safe shrink-0"
              aria-hidden="true"
            />
            <span className="font-medium text-ink">
              {isSubscription
                ? copy.proSection.billingCycleLabels.subscription
                : copy.proSection.billingCycleLabels.oneTime}
            </span>
            <span className="text-ink-muted">·</span>
            <span>{billingDisclosure}</span>
            <span className="text-ink-muted">·</span>
            <span>{taxNote}</span>
          </div>

          {/* Activation steps */}
          <div className="rounded-2xl border border-hairline bg-surface p-4 sm:p-5 flex flex-col gap-2.5">
            <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
              {copy.proSection.deliveryTitle}
            </div>
            <ol className="m-0 list-none p-0 flex flex-col gap-2 text-[13.5px] leading-[1.6] text-ink-secondary">
              {copy.proSection.deliverySteps.map((step, idx) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="font-mono text-[11.5px] font-semibold text-ink tabular-nums pt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <a href={downloadHref} className="btn-primary w-full no-underline">
            <span>{copy.proSection.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <div className="flex flex-col gap-1.5 pt-0.5 text-[12px] leading-[1.65] text-ink-muted text-center">
            <p className="m-0">{copy.proSection.ctaSubnote}</p>
            <p className="m-0">
              {regionNote}
              {regionNote !== copy.currencySelector.autoRegionHint
                ? ` ${copy.currencySelector.autoRegionHint}`
                : ""}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
