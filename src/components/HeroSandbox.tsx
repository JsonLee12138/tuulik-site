import { useState } from "react";
import { BellRing, MailCheck, ShieldCheck, VolumeX } from "lucide-react";
import type { SiteCopy } from "../i18n";

interface HeroSandboxProps {
  copy: SiteCopy["sandbox"];
}

type TierKey = "instant" | "digest" | "silent";

const TIER_META: Record<
  TierKey,
  {
    icon: typeof BellRing;
    dotClass: string;
    pillClass: string;
    borderClass: string;
  }
> = {
  instant: {
    icon: BellRing,
    dotClass: "bg-instant",
    pillClass: "bg-instant-soft text-instant",
    borderClass: "border-l-instant",
  },
  digest: {
    icon: MailCheck,
    dotClass: "bg-digest",
    pillClass: "bg-digest-soft text-digest",
    borderClass: "border-l-digest",
  },
  silent: {
    icon: VolumeX,
    dotClass: "bg-silent",
    pillClass: "bg-silent-soft text-silent",
    borderClass: "border-l-silent",
  },
};

export default function HeroSandbox({ copy }: HeroSandboxProps) {
  const [activeTier, setActiveTier] = useState<TierKey>("instant");
  const [selectedMsgIdx, setSelectedMsgIdx] = useState(0);

  const tier = copy.tiers[activeTier];
  const tierMeta = TIER_META[activeTier];
  const selectedMsg = tier.messages[selectedMsgIdx] ?? tier.messages[0];

  const handleSelectTier = (nextTier: TierKey) => {
    setActiveTier(nextTier);
    setSelectedMsgIdx(0);
  };

  return (
    <div
      className="rounded-[20px] border border-hairline bg-surface overflow-hidden"
      style={{ boxShadow: "var(--shadow-window)" }}
    >
      {/* Window Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-subtle/55 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
          <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
        </div>

        <span className="text-[12px] font-medium text-ink-secondary">{copy.windowTitle}</span>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-safe" aria-hidden="true" />
          <span>{copy.daemonBadge}</span>
        </span>
      </div>

      {/* 3-Pane Desktop Inbox */}
      <div className="grid lg:grid-cols-[216px_320px_1fr] min-h-[340px]">
        {/* Pane 1: Wind-Chime Queues & Connected Mailboxes */}
        <aside className="bg-subtle/60 border-b lg:border-b-0 lg:border-r border-hairline p-3.5 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="px-2 text-[11px] font-medium text-ink-muted">{copy.queuesLabel}</div>
            <div
              className="grid grid-cols-3 lg:grid-cols-1 gap-1"
              role="tablist"
              aria-label={copy.queuesLabel}
            >
              {(["instant", "digest", "silent"] as const).map((key) => {
                const item = copy.tiers[key];
                const meta = TIER_META[key];
                const Icon = meta.icon;
                const selected = key === activeTier;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectTier(key)}
                    className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                      selected
                        ? "bg-surface text-ink shadow-sm border border-hairline"
                        : "text-ink-secondary hover:text-ink hover:bg-surface/60 border border-transparent"
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${meta.dotClass}`}
                        aria-hidden="true"
                      />
                      <Icon
                        className="h-3.5 w-3.5 text-ink-secondary shrink-0 hidden sm:block"
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                      {item.messages.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:block pt-4 border-t border-hairline space-y-2">
            <div className="px-2 text-[11px] font-medium text-ink-muted">{copy.accountsLabel}</div>
            <ul className="m-0 list-none p-0 space-y-1">
              {copy.accounts.map((acc) => (
                <li
                  key={acc.name}
                  className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[12px]"
                >
                  <span className="flex items-center gap-2 text-ink min-w-0">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-safe shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{acc.name}</span>
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted shrink-0">
                    {acc.protocol}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Pane 2: Queue List */}
        <div className="border-b lg:border-b-0 lg:border-r border-hairline bg-surface flex flex-col">
          <div className="border-b border-hairline px-4 py-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${tierMeta.pillClass}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${tierMeta.dotClass}`}
                  aria-hidden="true"
                />
                <span>{tier.badge}</span>
              </span>
              <span className="font-mono text-[10.5px] text-ink-muted truncate">
                {tier.ruleLabel}
              </span>
            </div>
            <p className="text-[12px] leading-snug text-ink-secondary m-0">{tier.summary}</p>
          </div>

          <div className="divide-y divide-hairline">
            {tier.messages.map((msg, idx) => {
              const active = idx === selectedMsgIdx;
              return (
                <button
                  key={`${activeTier}-${idx}`}
                  type="button"
                  onClick={() => setSelectedMsgIdx(idx)}
                  aria-pressed={active}
                  className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer border-l-2 ${
                    active
                      ? `bg-subtle/75 ${tierMeta.borderClass}`
                      : "bg-surface hover:bg-subtle/35 border-l-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[12.5px] font-semibold text-ink truncate">
                      {msg.from}
                    </span>
                    <span className="font-mono text-[10.5px] text-ink-muted shrink-0 tabular-nums">
                      {msg.time}
                    </span>
                  </div>
                  <div className="text-[13px] font-medium text-ink truncate mb-1">
                    {msg.subject}
                  </div>
                  <div className="text-[12px] text-ink-secondary truncate">{msg.snippet}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pane 3: Reading & Triage Inspector */}
        <div className="bg-canvas/55 p-5 sm:p-6 flex flex-col justify-between gap-5 text-left">
          {selectedMsg && (
            <>
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-hairline">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="h-9 w-9 rounded-full bg-subtle border border-hairline flex items-center justify-center text-[13px] font-semibold text-ink shrink-0"
                      aria-hidden="true"
                    >
                      {selectedMsg.from.slice(0, 1).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[13.5px] font-semibold text-ink">
                          {selectedMsg.from}
                        </span>
                        <span className="rounded-full border border-hairline bg-surface px-2 py-0.5 font-mono text-[10.5px] text-ink-secondary">
                          {selectedMsg.account}
                        </span>
                      </div>
                      <div className="font-mono text-[11px] text-ink-muted mt-0.5 tabular-nums">
                        {selectedMsg.time}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium shrink-0 ${tierMeta.pillClass}`}
                  >
                    {selectedMsg.tag}
                  </span>
                </div>

                <h3 className="text-[16px] sm:text-[17px] font-semibold tracking-[-0.015em] text-ink m-0">
                  {selectedMsg.subject}
                </h3>

                <p className="text-[13.5px] leading-[1.7] text-ink-secondary m-0">
                  {selectedMsg.body}
                </p>
              </div>

              {/* Local Triage Verdict Strip */}
              <div className="rounded-xl border border-hairline bg-surface p-3.5 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 text-[12px]">
                  <ShieldCheck className="h-4 w-4 text-safe shrink-0" aria-hidden="true" />
                  <span className="font-medium text-ink">{copy.verdictLabel}:</span>
                  <code className="rounded-md bg-subtle px-2 py-0.5 font-mono text-[11px] text-breeze font-medium">
                    {selectedMsg.pipeline}
                  </code>
                </div>
                <span className="text-[11.5px] text-ink-muted">{copy.localNote}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
