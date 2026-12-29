import type { Locale } from "../i18n/types";
import { PADDLE_BUYER_TERMS_URL } from "../i18n/legal/constants";
import { PRICING_BY_CURRENCY } from "../i18n/pricing-data";
import { getCnPricingCopy } from "../i18n/pricing/cn-overrides";
import type { PricingCopy } from "../i18n/pricing";
import { useDetectedRegion } from "../lib/region-client";
import PricingTiers from "./PricingTiers";

interface PricingPageContentProps {
  locale: Locale;
  copy: PricingCopy;
  downloadHref: string;
  termsHref: string;
  privacyHref: string;
  refundHref: string;
}

export default function PricingPageContent({
  locale,
  copy,
  downloadHref,
  termsHref,
  privacyHref,
  refundHref,
}: PricingPageContentProps) {
  const { currency, region } = useDetectedRegion();
  const isCn = region === "cn";
  const effectiveCopy = isCn ? getCnPricingCopy(locale, copy) : copy;
  const activeConfig = PRICING_BY_CURRENCY[currency];
  const freeColLabel = effectiveCopy.comparison.freeCol.includes("0")
    ? effectiveCopy.comparison.freeCol
    : `${effectiveCopy.comparison.freeCol} (${activeConfig.symbol}0)`;

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20 flex flex-col gap-14 sm:gap-16">
      {/* Hero */}
      <header className="max-w-[780px] flex flex-col gap-4">
        <div className="eyebrow">{effectiveCopy.hero.eyebrow}</div>
        <h1
          data-region-sensitive
          data-currency-sensitive
          className="text-[40px] sm:text-[54px] font-semibold tracking-[-0.035em] leading-[1.08] text-ink m-0"
        >
          <span className="block">{effectiveCopy.hero.titleLine1}</span>
          <span className="block">{effectiveCopy.hero.titleLine2}</span>
        </h1>
        <p className="text-[16.5px] sm:text-[18px] leading-[1.6] text-ink-secondary m-0 max-w-[680px]">
          {effectiveCopy.hero.subtitle}
        </p>
        <div data-region-sensitive className="flex flex-wrap items-center gap-2 pt-1">
          {effectiveCopy.hero.badges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 py-1 text-[12px] font-medium text-ink-secondary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-safe shrink-0" aria-hidden="true" />
              <span>{badge}</span>
            </span>
          ))}
        </div>
      </header>

      {/* Auto-detected regional pricing (no manual switcher) */}
      <section aria-label={effectiveCopy.proSection.title}>
        <PricingTiers
          locale={locale}
          currency={currency}
          copy={effectiveCopy}
          downloadHref={downloadHref}
        />
      </section>

      {/* Feature comparison table */}
      <section
        data-region-sensitive
        data-currency-sensitive
        className="rounded-[28px] border border-hairline bg-surface overflow-hidden"
        aria-labelledby="pricing-compare-heading"
      >
        <div className="border-b border-hairline px-6 py-4 bg-canvas">
          <h2
            id="pricing-compare-heading"
            className="text-[18px] font-semibold tracking-[-0.02em] text-ink m-0"
          >
            {effectiveCopy.comparison.heading}
          </h2>
        </div>
        <div className="overflow-x-auto tuulik-scroll">
          <table className="w-full text-left border-collapse text-[14px]">
            <thead>
              <tr className="border-b border-hairline bg-surface text-[12.5px] font-semibold text-ink-muted">
                <th className="py-3 px-6">{effectiveCopy.comparison.featureCol}</th>
                <th className="py-3 px-6">{freeColLabel}</th>
                <th className="py-3 px-6 text-ink">{effectiveCopy.comparison.proCol}</th>
              </tr>
            </thead>
            <tbody className="bg-canvas divide-y divide-hairline">
              {effectiveCopy.comparison.rows.map((row) => (
                <tr key={row.feature}>
                  <td className="py-3.5 px-6 font-medium text-ink">{row.feature}</td>
                  <td className="py-3.5 px-6 text-ink-secondary">{row.freeValue}</td>
                  <td className="py-3.5 px-6 text-ink font-medium">{row.proValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Billing & Legal compliance box */}
      <section
        data-region-sensitive
        className="card border border-strong p-7 sm:p-9 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-2 max-w-[820px]">
          <div className="eyebrow">{effectiveCopy.morBox.eyebrow}</div>
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-ink m-0">
            {effectiveCopy.morBox.title}
          </h2>
          <p className="text-[15px] leading-[1.7] text-ink-secondary m-0">
            {effectiveCopy.morBox.body}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <a href={refundHref} className="btn-secondary h-9 px-4 text-[13px] no-underline">
            {effectiveCopy.morBox.linksLabel.refund}
          </a>
          <a href={termsHref} className="btn-secondary h-9 px-4 text-[13px] no-underline">
            {effectiveCopy.morBox.linksLabel.terms}
          </a>
          <a href={privacyHref} className="btn-secondary h-9 px-4 text-[13px] no-underline">
            {effectiveCopy.morBox.linksLabel.privacy}
          </a>
          {!isCn && effectiveCopy.morBox.linksLabel.paddleTerms && (
            <a
              href={PADDLE_BUYER_TERMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1 px-4 text-[13px] font-medium text-ink-secondary hover:text-ink underline underline-offset-4 transition-colors"
            >
              <span>{effectiveCopy.morBox.linksLabel.paddleTerms}</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </section>

      {/* Transparent Fair Use Policy */}
      <section className="flex flex-col gap-6">
        <div className="max-w-[740px] flex flex-col gap-2.5">
          <div className="eyebrow">{effectiveCopy.fup.eyebrow}</div>
          <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.18] text-ink m-0">
            {effectiveCopy.fup.title}
          </h2>
          <p className="text-[15.5px] leading-[1.7] text-ink-secondary m-0">
            {effectiveCopy.fup.body}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {effectiveCopy.fup.zones.map((zone) => (
            <div key={zone.label} className="card border border-hairline p-6 flex flex-col gap-2">
              <div className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                {zone.label}
              </div>
              <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-ink m-0">
                {zone.title}
              </h3>
              <p className="text-[14px] leading-[1.65] text-ink-secondary m-0">{zone.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing FAQ */}
      <section data-region-sensitive className="max-w-[820px] flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <div className="eyebrow">{effectiveCopy.faq.eyebrow}</div>
          <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] text-ink m-0">
            {effectiveCopy.faq.title}
          </h2>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {effectiveCopy.faq.items.map((item) => (
            <div key={item.question} className="py-5 flex flex-col gap-2">
              <h3 className="text-[16.5px] font-semibold text-ink m-0">{item.question}</h3>
              <p className="text-[15px] leading-[1.7] text-ink-secondary m-0">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
