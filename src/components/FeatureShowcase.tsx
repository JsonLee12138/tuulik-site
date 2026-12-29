import { useState } from "react";
import { Check, Languages, Laptop, Lock, RotateCcw, ShieldCheck, Sparkles, X } from "lucide-react";
import type { Locale, SiteCopy } from "../i18n";
import { PRICING_BY_CURRENCY } from "../i18n/pricing-data";
import { useDetectedRegion } from "../lib/region-client";
import ProviderGlyph from "./ProviderGlyph";

interface FeatureShowcaseProps {
  locale: Locale;
  copy: SiteCopy["home"]["features"];
  pricingHref?: string;
}

const STARTING_PRICE_BADGE: Record<Locale, (price: string, isOneTime: boolean) => string> = {
  en: (price, isOneTime) => (isOneTime ? `From ${price}/30d` : `From ${price}/mo`),
  zh: (price) => `${price}/月起`,
  ja: (price, isOneTime) => (isOneTime ? `${price}/30日〜` : `月額 ${price}〜`),
  ko: (price, isOneTime) => (isOneTime ? `${price}/30일~` : `월 ${price}~`),
};

const CN_MANAGED_BODY: Record<Locale, string> = {
  en: "Zero-setup cloud AI for triage, summaries, translation, and drafts via one-time pass (no auto-renewal).",
  zh: "免配置开箱即用云端摘要、翻译与草稿生成，一次性时长卡、到期不自动续费。",
  ja: "設定不要のクラウド要約・翻訳・下書きを買い切りパスで利用できます（自動更新なし）。",
  ko: "설정 없이 바로 쓰는 클라우드 요약·번역·초안 작성을 기간제 패스로 제공합니다(자동 갱신 없음).",
};

type TierKey = "instant" | "digest" | "silent";
type LangTab = "original" | "translated" | "reply";

const TIER_DOT: Record<TierKey, string> = {
  instant: "bg-instant",
  digest: "bg-digest",
  silent: "bg-silent",
};

export default function FeatureShowcase({
  locale,
  copy,
  pricingHref = "/pricing/",
}: FeatureShowcaseProps) {
  const { triage, language, approval, privacy } = copy.pillars;
  const { currency, region } = useDetectedRegion();
  const isCn = region === "cn";
  const activePricing = PRICING_BY_CURRENCY[currency];
  const startingPrice = activePricing.plans[0]?.price ?? "$4.99";
  const managedBadgeText = STARTING_PRICE_BADGE[locale](
    startingPrice,
    activePricing.billingModel === "one_time_pass",
  );
  const managedBodyText = isCn ? CN_MANAGED_BODY[locale] : privacy.tiers.managedBody;

  const [tierFilter, setTierFilter] = useState<"all" | TierKey>("all");
  const [learnedTier, setLearnedTier] = useState<TierKey>(triage.learnDefaultTier);
  const [langTab, setLangTab] = useState<LangTab>("translated");
  const [selectedBatches, setSelectedBatches] = useState<Record<string, boolean>>({
    promos: true,
    digests: true,
  });
  const [cleanupConfirmed, setCleanupConfirmed] = useState(false);
  const [approvalState, setApprovalState] = useState<"pending" | "approved" | "rejected">(
    "pending",
  );

  const filteredMessages =
    tierFilter === "all"
      ? triage.messages
      : triage.messages.filter((msg) => msg.tier === tierFilter);

  const selectedCount = approval.batches.reduce(
    (sum, batch) => (selectedBatches[batch.id] ? sum + batch.count : sum),
    0,
  );

  return (
    <section id="features" className="py-20 sm:py-28 bg-canvas">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-20 sm:space-y-28">
        <div className="max-w-[780px] space-y-4">
          <h2 className="h-section">{copy.title}</h2>
          <p className="text-[17px] leading-[1.6] text-ink-secondary">{copy.subtitle}</p>
        </div>

        {/* 01. Triage + 1-click local learning */}
        <div className="grid gap-8 lg:grid-cols-[400px_1fr] lg:gap-14 items-center">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-[12px] font-mono text-ink-muted tabular-nums">
              <span className="font-semibold text-ink">{triage.index}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-sans text-ink-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-safe" aria-hidden="true" />
                <span>{copy.interactiveBadge}</span>
              </span>
            </div>
            <h3 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.18] text-ink">
              {triage.title}
            </h3>
            <p className="text-[15.5px] leading-[1.7] text-ink-secondary">{triage.body}</p>
          </div>

          <div className="rounded-[22px] border border-hairline bg-surface p-4 sm:p-6 space-y-4 shadow-[var(--shadow-card)]">
            <div className="rounded-[16px] border border-hairline bg-elevated overflow-hidden">
              <div className="flex flex-wrap items-center gap-1.5 border-b border-hairline px-4 py-3">
                <button
                  type="button"
                  onClick={() => setTierFilter("all")}
                  className={`rounded-full px-3 py-1 text-[12.5px] font-medium transition-colors cursor-pointer ${
                    tierFilter === "all"
                      ? "bg-brand-fill text-brand-on"
                      : "text-ink-secondary hover:text-ink hover:bg-surface"
                  }`}
                >
                  {triage.allTab}
                </button>
                {(["instant", "digest", "silent"] as const).map((tier) => {
                  const active = tierFilter === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setTierFilter(tier)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-brand-fill text-brand-on"
                          : "text-ink-secondary hover:text-ink hover:bg-surface"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${TIER_DOT[tier]}`}
                        aria-hidden="true"
                      />
                      <span>{triage.labels[tier]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="divide-y divide-hairline">
                {filteredMessages.map((msg, i) => (
                  <div
                    key={`${msg.tier}-${i}`}
                    className="flex items-center justify-between gap-4 px-4 py-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`mt-2 h-2 w-2 rounded-full shrink-0 ${TIER_DOT[msg.tier]}`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[13.5px]">
                          <span className="font-semibold text-ink truncate">{msg.from}</span>
                          <span className="text-[12px] text-ink-muted shrink-0">{msg.time}</span>
                        </div>
                        <div className="text-[13.5px] text-ink-secondary truncate">
                          {msg.subject}
                        </div>
                      </div>
                    </div>
                    <span className="hidden sm:inline-flex rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11.5px] text-ink-secondary shrink-0">
                      {msg.verdict}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[14px] border border-hairline bg-elevated px-4 py-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-ink-secondary">
                <span>{triage.learnPrompt}</span>
                <span className="font-mono text-[11.5px] text-ink-muted">{triage.learnSender}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["instant", "digest", "silent"] as const).map((tier) => {
                  const active = learnedTier === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setLearnedTier(tier)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-brand-fill text-brand-on"
                          : "border border-hairline bg-surface text-ink-secondary hover:text-ink hover:border-strong"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${TIER_DOT[tier]}`}
                        aria-hidden="true"
                      />
                      <span>{triage.labels[tier]}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-2 text-[12.5px] text-ink">
                <Check className="h-3.5 w-3.5 shrink-0 text-safe" aria-hidden="true" />
                <span>
                  {triage.learnedTemplate
                    .replace("{sender}", triage.learnSender)
                    .replace("{tier}", triage.labels[learnedTier])}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 02. Cross-language summaries, translation & reply drafts */}
        <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-14 items-center border-t border-hairline pt-20 sm:pt-24">
          <div className="order-2 lg:order-1 rounded-[22px] border border-hairline bg-surface p-4 sm:p-6 shadow-[var(--shadow-card)]">
            <div className="rounded-[16px] border border-hairline bg-elevated overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-3">
                <div className="inline-flex items-center gap-1 rounded-full bg-surface p-0.5 border border-hairline">
                  {(["original", "translated", "reply"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setLangTab(tab)}
                      className={`rounded-full px-3 py-1 text-[12.5px] font-medium transition-colors cursor-pointer ${
                        langTab === tab
                          ? "bg-elevated text-ink shadow-sm"
                          : "text-ink-secondary hover:text-ink"
                      }`}
                    >
                      {language.tabs[tab]}
                    </button>
                  ))}
                </div>
                <Languages className="h-4 w-4 text-ink-muted shrink-0" aria-hidden="true" />
              </div>

              <div className="p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-ink truncate">
                      {language.sender}
                    </div>
                    <div className="text-[12px] font-mono text-ink-muted truncate">
                      {language.senderEmail}
                    </div>
                  </div>
                  <span className="text-[12px] text-ink-muted shrink-0">{language.time}</span>
                </div>

                {langTab === "original" && (
                  <div className="space-y-3">
                    <span className="inline-flex rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11.5px] font-medium text-ink-secondary">
                      {language.originalLangBadge}
                    </span>
                    <div className="text-[15.5px] font-semibold text-ink leading-snug">
                      {language.originalSubject}
                    </div>
                    <p className="text-[14px] leading-[1.7] text-ink-secondary whitespace-pre-line">
                      {language.originalBody}
                    </p>
                  </div>
                )}

                {langTab === "translated" && (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-hairline bg-surface p-3.5 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
                        <Sparkles className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
                        <span>{language.summaryTitle}</span>
                      </div>
                      <ul className="list-none p-0 space-y-1 text-[13px] text-ink-secondary">
                        {language.summaryBullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-ink shrink-0"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <span className="inline-flex rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11.5px] font-medium text-ink-secondary">
                        {language.translatedLangBadge}
                      </span>
                      <div className="text-[15.5px] font-semibold text-ink leading-snug">
                        {language.translatedSubject}
                      </div>
                      <p className="text-[14px] leading-[1.7] text-ink-secondary whitespace-pre-line">
                        {language.translatedBody}
                      </p>
                    </div>
                  </div>
                )}

                {langTab === "reply" && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[12.5px] font-mono text-ink-muted truncate">
                        {language.replyToLabel}
                      </span>
                      <span className="inline-flex rounded-full bg-safe-soft px-2.5 py-0.5 text-[11.5px] font-medium text-safe">
                        {language.replyBadge}
                      </span>
                    </div>
                    <div className="rounded-xl border border-strong bg-surface p-4 text-[13.5px] leading-[1.68] text-ink whitespace-pre-line">
                      {language.replyDraft}
                    </div>
                    <p className="text-[12px] text-ink-muted">{language.replySendNote}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-4">
            <div className="flex items-center gap-2.5 text-[12px] font-mono text-ink-muted tabular-nums">
              <span className="font-semibold text-ink">{language.index}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-sans text-ink-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-safe" aria-hidden="true" />
                <span>{copy.interactiveBadge}</span>
              </span>
            </div>
            <h3 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.18] text-ink">
              {language.title}
            </h3>
            <p className="text-[15.5px] leading-[1.7] text-ink-secondary">{language.body}</p>
          </div>
        </div>

        {/* 03. Bulk cleanup + human approval card */}
        <div className="grid gap-8 lg:grid-cols-[400px_1fr] lg:gap-14 items-center border-t border-hairline pt-20 sm:pt-24">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-[12px] font-mono text-ink-muted tabular-nums">
              <span className="font-semibold text-ink">{approval.index}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-sans text-ink-secondary">
                <span className="h-1.5 w-1.5 rounded-full bg-safe" aria-hidden="true" />
                <span>{copy.interactiveBadge}</span>
              </span>
            </div>
            <h3 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.18] text-ink">
              {approval.title}
            </h3>
            <p className="text-[15.5px] leading-[1.7] text-ink-secondary">{approval.body}</p>
          </div>

          <div className="rounded-[22px] border border-hairline bg-surface p-4 sm:p-6 space-y-4 shadow-[var(--shadow-card)]">
            <div className="rounded-[16px] border border-hairline bg-elevated overflow-hidden">
              {cleanupConfirmed ? (
                <div className="p-6 text-center space-y-3">
                  <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-safe-soft text-safe">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="text-[15px] font-semibold text-ink">
                    {approval.confirmedTitle}
                  </div>
                  <p className="text-[13px] text-ink-secondary">{approval.confirmedNote}</p>
                  <button
                    type="button"
                    onClick={() => setCleanupConfirmed(false)}
                    className="btn-secondary h-8 px-3.5 text-[12.5px]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{approval.resetBtn}</span>
                  </button>
                </div>
              ) : (
                <>
                  <div className="divide-y divide-hairline">
                    {approval.batches.map((batch) => {
                      const checked = Boolean(selectedBatches[batch.id]);
                      return (
                        <label
                          key={batch.id}
                          className="flex items-center justify-between gap-4 px-4 py-3.5 cursor-pointer hover:bg-surface/60 transition-colors"
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setSelectedBatches((prev) => ({
                                  ...prev,
                                  [batch.id]: !prev[batch.id],
                                }))
                              }
                              className="h-4 w-4 accent-[var(--brand-fill)] rounded cursor-pointer"
                            />
                            <span className="min-w-0">
                              <span className="block text-[14px] font-medium text-ink truncate">
                                {batch.label}
                              </span>
                              <span className="block text-[12px] font-mono text-ink-muted truncate">
                                {batch.sender}
                              </span>
                            </span>
                          </span>
                          <span className="font-mono text-[13px] font-medium text-ink tabular-nums shrink-0">
                            {batch.count}
                          </span>
                        </label>
                      );
                    })}
                    <div className="flex items-center justify-between gap-4 px-4 py-3 bg-surface/50">
                      <span className="flex items-center gap-2.5 min-w-0 text-ink-secondary">
                        <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="text-[13.5px] truncate">{approval.protectedSender}</span>
                      </span>
                      <span className="rounded-full border border-hairline bg-elevated px-2.5 py-0.5 text-[11px] font-medium text-ink shrink-0">
                        {approval.protectedBadge}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-end border-t border-hairline bg-surface px-4 py-3">
                    <button
                      type="button"
                      disabled={selectedCount === 0}
                      onClick={() => setCleanupConfirmed(true)}
                      className="btn-primary h-8 px-4 text-[12.5px] disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                      {selectedCount > 0
                        ? approval.actionTemplate.replace("{count}", String(selectedCount))
                        : approval.emptyAction}
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Confirmation card */}
            <div className="rounded-[16px] border border-strong bg-elevated p-4 space-y-3">
              <div className="flex items-center gap-2 text-[13px] text-ink-secondary">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>“{approval.assistantPrompt}”</span>
              </div>
              {approvalState === "pending" ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[14px] font-semibold text-ink">
                      {approval.pendingTitle}
                    </span>
                    <span className="rounded-full bg-instant-soft px-2.5 py-0.5 text-[11px] font-medium text-instant shrink-0">
                      {approval.pendingBadge}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setApprovalState("approved")}
                      className="btn-primary h-8 px-3.5 text-[12.5px]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{approval.confirmBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setApprovalState("rejected")}
                      className="btn-secondary h-8 px-3.5 text-[12.5px]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{approval.rejectBtn}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-medium text-ink">
                    {approvalState === "approved" ? (
                      <Check className="h-4 w-4 text-safe" aria-hidden="true" />
                    ) : (
                      <X className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                    )}
                    <span>
                      {approvalState === "approved" ? approval.approvedMsg : approval.rejectedMsg}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setApprovalState("pending")}
                    className="btn-secondary h-8 px-3 text-[12px]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>{approval.resetBtn}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 04. Private local-first architecture + Free app / flexible AI */}
        <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-14 items-center border-t border-hairline pt-20 sm:pt-24">
          <div className="order-2 lg:order-1 rounded-[22px] border border-hairline bg-surface p-5 sm:p-7 space-y-6 shadow-[var(--shadow-card)]">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated px-3.5 py-1 text-[12px] font-medium text-ink">
                <ShieldCheck className="h-3.5 w-3.5 text-safe" aria-hidden="true" />
                <span>{privacy.badge}</span>
              </span>
            </div>

            <div className="grid grid-cols-[1fr_64px_1fr] sm:grid-cols-[1fr_96px_1fr] items-center gap-2">
              <div className="rounded-[16px] border border-strong bg-elevated p-4 space-y-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-surface border border-hairline text-ink">
                  <Laptop className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[14.5px] font-semibold text-ink">{privacy.deviceLabel}</div>
                  <div className="text-[12px] leading-[1.45] text-ink-secondary mt-0.5">
                    {privacy.deviceSub}
                  </div>
                </div>
              </div>

              <svg
                viewBox="0 0 110 180"
                className="w-full h-[148px] text-ink-muted overflow-visible"
                aria-hidden="true"
              >
                {[22, 66, 114, 158].map((yEnd, idx) => (
                  <g key={yEnd}>
                    <path
                      d={`M 0 90 C 48 90, 62 ${yEnd}, 110 ${yEnd}`}
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.28"
                      strokeWidth="1.5"
                    />
                    <circle r="2.5" fill="var(--text-primary)">
                      <animateMotion
                        dur="2.8s"
                        begin={`${idx * 0.45}s`}
                        repeatCount="indefinite"
                        path={`M 0 90 C 48 90, 62 ${yEnd}, 110 ${yEnd}`}
                      />
                    </circle>
                  </g>
                ))}
              </svg>

              <div className="space-y-2">
                {privacy.providers.map((prov) => (
                  <div
                    key={prov.id}
                    className="rounded-xl border border-hairline bg-elevated px-3 py-2 flex items-center gap-2"
                  >
                    <ProviderGlyph id={prov.id} size={17} />
                    <span className="text-[13px] font-medium text-ink truncate">{prov.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-2 border-t border-hairline">
              <div className="rounded-2xl border border-hairline bg-elevated p-4 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13.5px] font-semibold text-ink">
                    {privacy.tiers.freeTitle}
                  </span>
                  <span className="rounded-full bg-safe-soft px-2 py-0.5 text-[11px] font-medium text-safe shrink-0">
                    {privacy.tiers.freeBadge}
                  </span>
                </div>
                <p className="text-[12.5px] leading-[1.55] text-ink-secondary">
                  {privacy.tiers.freeBody}
                </p>
              </div>
              <div
                data-region-sensitive
                data-currency-sensitive
                className="rounded-2xl border border-hairline bg-elevated p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13.5px] font-semibold text-ink">
                    {privacy.tiers.managedTitle}
                  </span>
                  <span className="rounded-full border border-hairline bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-secondary shrink-0">
                    {managedBadgeText}
                  </span>
                </div>
                <p className="text-[12.5px] leading-[1.55] text-ink-secondary">{managedBodyText}</p>
                <a
                  href={pricingHref}
                  className="inline-flex items-center gap-1 text-[12.5px] font-medium text-ink underline underline-offset-4 hover:opacity-75 transition-opacity"
                >
                  <span>{privacy.tiers.managedLinkLabel}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-4">
            <div className="text-[12px] font-mono font-semibold text-ink tabular-nums">
              {privacy.index}
            </div>
            <h3 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.18] text-ink">
              {privacy.title}
            </h3>
            <p className="text-[15.5px] leading-[1.7] text-ink-secondary">{privacy.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
