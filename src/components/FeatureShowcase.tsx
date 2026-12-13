import { useState } from "react";
import { Check, Laptop, Lock, RotateCcw, ShieldCheck, Sparkles, X } from "lucide-react";
import type { SiteCopy } from "../i18n";
import ProviderGlyph from "./ProviderGlyph";

interface FeatureShowcaseProps {
  copy: SiteCopy["home"]["features"];
}

type FeatureKey = "tiers" | "learns" | "cleanup" | "local" | "assistant";
type TierKey = "instant" | "digest" | "silent";

const TIER_DOT: Record<TierKey, string> = {
  instant: "bg-instant",
  digest: "bg-digest",
  silent: "bg-silent",
};

export default function FeatureShowcase({ copy }: FeatureShowcaseProps) {
  const [activeKey, setActiveKey] = useState<FeatureKey>("tiers");
  const [tierFilter, setTierFilter] = useState<"all" | TierKey>("all");
  const [learnedTier, setLearnedTier] = useState<TierKey>(copy.showcase.learns.defaultTier);
  const [selectedBatches, setSelectedBatches] = useState<Record<string, boolean>>({
    promos: true,
    digests: true,
  });
  const [cleanupConfirmed, setCleanupConfirmed] = useState(false);
  const [assistantState, setAssistantState] = useState<"pending" | "approved" | "rejected">(
    "pending",
  );

  const activeIndex = Math.max(
    0,
    copy.items.findIndex((item) => item.key === activeKey),
  );
  const activeItem = copy.items[activeIndex] ?? copy.items[0];
  const sc = copy.showcase;

  const filteredMessages =
    tierFilter === "all"
      ? sc.tiers.messages
      : sc.tiers.messages.filter((msg) => msg.tier === tierFilter);

  const selectedCount = sc.cleanup.batches.reduce(
    (sum, batch) => (selectedBatches[batch.id] ? sum + batch.count : sum),
    0,
  );

  const handleRowKeyDown = (event: React.KeyboardEvent, idx: number) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = copy.items[(idx + 1) % copy.items.length];
      if (next) setActiveKey(next.key);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev = copy.items[(idx - 1 + copy.items.length) % copy.items.length];
      if (prev) setActiveKey(prev.key);
    }
  };

  return (
    <section id="features" className="py-20 sm:py-28 bg-canvas">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-12 sm:space-y-14">
        <h2 className="h-section max-w-[780px]">{copy.title}</h2>

        <div className="grid gap-10 lg:grid-cols-[430px_1fr] lg:gap-14 items-start">
          {/* Left Column: Numbered Hairline Index */}
          <div
            role="tablist"
            aria-label={copy.title}
            className="border-y border-hairline divide-y divide-hairline"
          >
            {copy.items.map((item, idx) => {
              const active = item.key === activeKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveKey(item.key)}
                  onKeyDown={(e) => handleRowKeyDown(e, idx)}
                  className={`group relative w-full text-left py-5 pl-5 pr-3 transition-colors duration-150 cursor-pointer flex items-start gap-4 ${
                    active ? "bg-surface/65" : "hover:bg-surface/35"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-[2.5px] transition-opacity duration-150 ${
                      active ? "bg-ink opacity-100" : "bg-ink opacity-0"
                    }`}
                  />
                  <span
                    className={`font-mono text-[12px] pt-1 tabular-nums shrink-0 transition-colors ${
                      active ? "text-ink font-semibold" : "text-ink-muted group-hover:text-ink"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 space-y-2">
                    <span
                      className={`block text-[18px] font-semibold tracking-[-0.02em] leading-[1.25] transition-colors ${
                        active ? "text-ink" : "text-ink-secondary group-hover:text-ink"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span
                      className={`block text-[14.5px] leading-[1.6] transition-colors ${
                        active
                          ? "text-ink-secondary"
                          : "text-ink-muted group-hover:text-ink-secondary"
                      }`}
                    >
                      {item.body}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Interactive Studio Preview */}
          <div className="lg:sticky lg:top-24 rounded-[20px] border border-hairline bg-surface overflow-hidden shadow-[var(--shadow-card)]">
            {/* Slim Top Status Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-hairline bg-canvas/75 px-5 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-[12px] text-ink-muted tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(copy.items.length).padStart(2, "0")}
                </span>
                <span className="text-[13.5px] font-medium text-ink truncate">
                  {activeItem.title}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11.5px] text-ink-secondary shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-safe" aria-hidden="true" />
                <span>{copy.interactiveBadge}</span>
              </span>
            </div>

            {/* Interactive Preview Stage */}
            <div className="p-5 sm:p-8 min-h-[430px] sm:min-h-[470px] flex flex-col justify-center">
              {/* 01. Three-tier filterable inbox */}
              {activeKey === "tiers" && (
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
                      {sc.tiers.allTab}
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
                          <span>{sc.tiers.labels[tier]}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="divide-y divide-hairline">
                    {filteredMessages.map((msg, i) => (
                      <div
                        key={`${msg.tier}-${i}`}
                        className="flex items-center justify-between gap-4 px-4 py-3.5"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span
                            className={`mt-2 h-2 w-2 rounded-full shrink-0 ${TIER_DOT[msg.tier]}`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-[13.5px]">
                              <span className="font-semibold text-ink truncate">{msg.from}</span>
                              <span className="text-[12px] text-ink-muted shrink-0">
                                {msg.time}
                              </span>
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
              )}

              {/* 02. Interactive Rule Learning */}
              {activeKey === "learns" && (
                <div className="rounded-[16px] border border-hairline bg-elevated p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-4">
                    <div className="space-y-1 min-w-0">
                      <div className="text-[15.5px] font-semibold text-ink">{sc.learns.from}</div>
                      <div className="text-[12.5px] font-mono text-ink-muted">
                        {sc.learns.senderEmail}
                      </div>
                      <div className="text-[14px] text-ink-secondary pt-1">{sc.learns.subject}</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 py-1 text-[12px] font-medium text-ink">
                      <span
                        className={`h-2 w-2 rounded-full ${TIER_DOT[learnedTier]}`}
                        aria-hidden="true"
                      />
                      <span>{sc.tiers.labels[learnedTier]}</span>
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="text-[13px] font-medium text-ink-secondary">
                      {sc.learns.promptLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(["instant", "digest", "silent"] as const).map((tier) => {
                        const active = learnedTier === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setLearnedTier(tier)}
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                              active
                                ? "bg-brand-fill text-brand-on"
                                : "border border-hairline bg-surface text-ink-secondary hover:text-ink hover:border-strong"
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${TIER_DOT[tier]}`}
                              aria-hidden="true"
                            />
                            <span>{sc.tiers.labels[tier]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl border border-hairline bg-surface px-4 py-3 flex items-center gap-2.5 text-[13px] text-ink">
                    <Check className="h-4 w-4 shrink-0 text-safe" aria-hidden="true" />
                    <span>
                      {sc.learns.learnedTemplate
                        .replace("{sender}", sc.learns.senderEmail)
                        .replace("{tier}", sc.tiers.labels[learnedTier])}
                    </span>
                  </div>
                </div>
              )}

              {/* 03. Interactive Batch Cleanup */}
              {activeKey === "cleanup" && (
                <div className="rounded-[16px] border border-hairline bg-elevated overflow-hidden">
                  {cleanupConfirmed ? (
                    <div className="p-7 sm:p-8 text-center space-y-4">
                      <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-safe-soft text-safe">
                        <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-[16px] font-semibold text-ink">
                          {sc.cleanup.confirmedTitle}
                        </div>
                        <p className="text-[13.5px] text-ink-secondary">
                          {sc.cleanup.confirmedNote}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCleanupConfirmed(false)}
                        className="btn-secondary h-9 px-4 text-[13px]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{sc.cleanup.resetBtn}</span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="divide-y divide-hairline">
                        {sc.cleanup.batches.map((batch) => {
                          const checked = Boolean(selectedBatches[batch.id]);
                          return (
                            <label
                              key={batch.id}
                              className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer hover:bg-surface/60 transition-colors"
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
                                  <span className="block text-[14.5px] font-medium text-ink truncate">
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

                        {/* Protected whitelisted sender */}
                        <div className="flex items-center justify-between gap-4 px-5 py-4 bg-surface/50">
                          <span className="flex items-center gap-3 min-w-0 text-ink-secondary">
                            <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span className="text-[14px] truncate">
                              {sc.cleanup.protectedSender}
                            </span>
                          </span>
                          <span className="rounded-full border border-hairline bg-elevated px-2.5 py-0.5 text-[11.5px] font-medium text-ink shrink-0">
                            {sc.cleanup.protectedBadge}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-hairline bg-surface px-5 py-3.5">
                        <span className="text-[12.5px] text-ink-muted">
                          {sc.cleanup.protectedBadge}
                        </span>
                        <button
                          type="button"
                          disabled={selectedCount === 0}
                          onClick={() => setCleanupConfirmed(true)}
                          className="btn-primary h-9 px-4 text-[13px] disabled:opacity-45 disabled:cursor-not-allowed"
                        >
                          {selectedCount > 0
                            ? sc.cleanup.actionTemplate.replace("{count}", String(selectedCount))
                            : sc.cleanup.emptyAction}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* 04. Direct Local Connection Diagram (diagrams.md style) */}
              {activeKey === "local" && (
                <div className="space-y-6">
                  <div className="flex justify-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated px-3.5 py-1 text-[12.5px] font-medium text-ink">
                      <ShieldCheck className="h-3.5 w-3.5 text-safe" aria-hidden="true" />
                      <span>{sc.local.badge}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-[1fr_72px_1fr] sm:grid-cols-[1fr_110px_1fr] items-center gap-2">
                    {/* Left: User's computer */}
                    <div className="rounded-[16px] border border-strong bg-elevated p-4 sm:p-5 space-y-2.5">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-hairline text-ink">
                        <Laptop className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-[15px] font-semibold text-ink">
                          {sc.local.deviceLabel}
                        </div>
                        <div className="text-[12.5px] leading-[1.5] text-ink-secondary mt-0.5">
                          {sc.local.deviceSub}
                        </div>
                      </div>
                    </div>

                    {/* Center: Direct SVG lines + gentle pulse */}
                    <svg
                      viewBox="0 0 110 180"
                      className="w-full h-[160px] text-ink-muted overflow-visible"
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
                          <circle r="2.6" fill="var(--text-primary)">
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

                    {/* Right: Direct mail providers */}
                    <div className="space-y-2.5">
                      {sc.local.providers.map((prov) => (
                        <div
                          key={prov.id}
                          className="rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 flex items-center gap-2.5"
                        >
                          <ProviderGlyph id={prov.id} size={18} />
                          <span className="text-[13.5px] font-medium text-ink truncate">
                            {prov.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 05. Interactive AI Assistant Confirmation */}
              {activeKey === "assistant" && (
                <div className="space-y-4">
                  {/* Prompt */}
                  <div className="rounded-[14px] border border-hairline bg-elevated px-4 py-3 flex items-center gap-3">
                    <Sparkles className="h-4 w-4 shrink-0 text-ink-secondary" aria-hidden="true" />
                    <span className="text-[14px] text-ink font-medium">
                      “{sc.assistant.prompt}”
                    </span>
                  </div>

                  {/* Read-only completed result */}
                  <div className="rounded-[14px] border border-hairline bg-elevated px-4 py-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Check className="h-4 w-4 shrink-0 text-safe" aria-hidden="true" />
                      <span className="text-[13.5px] text-ink truncate">
                        {sc.assistant.readResultTitle}
                      </span>
                    </div>
                    <span className="rounded-full bg-surface border border-hairline px-2.5 py-0.5 text-[11.5px] text-ink-secondary shrink-0">
                      {sc.assistant.readResultBadge}
                    </span>
                  </div>

                  {/* Mutating action requiring approval */}
                  <div className="rounded-[16px] border border-strong bg-elevated p-5 space-y-4">
                    {assistantState === "pending" ? (
                      <>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[15px] font-semibold text-ink">
                            {sc.assistant.pendingTitle}
                          </span>
                          <span className="rounded-full bg-instant-soft px-2.5 py-0.5 text-[11.5px] font-medium text-instant shrink-0">
                            {sc.assistant.pendingBadge}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setAssistantState("approved")}
                            className="btn-primary h-9 px-4 text-[13px]"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{sc.assistant.confirmBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setAssistantState("rejected")}
                            className="btn-secondary h-9 px-4 text-[13px]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{sc.assistant.rejectBtn}</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-[14px] font-medium text-ink">
                          {assistantState === "approved" ? (
                            <Check className="h-4 w-4 text-safe" aria-hidden="true" />
                          ) : (
                            <X className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                          )}
                          <span>
                            {assistantState === "approved"
                              ? sc.assistant.approvedMsg
                              : sc.assistant.rejectedMsg}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setAssistantState("pending")}
                          className="btn-secondary h-8 px-3.5 text-[12px]"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>{sc.assistant.resetBtn}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
