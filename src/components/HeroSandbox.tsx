import { useState } from "react";
import { BellRing, MailCheck, VolumeX } from "lucide-react";
import type { SiteCopy } from "../i18n";

interface HeroSandboxProps {
  copy: SiteCopy["sandbox"];
}

type TierKey = "instant" | "digest" | "silent";

const TIER_ICONS: Record<TierKey, typeof BellRing> = {
  instant: BellRing,
  digest: MailCheck,
  silent: VolumeX,
};

export default function HeroSandbox({ copy }: HeroSandboxProps) {
  const [activeTier, setActiveTier] = useState<TierKey>("instant");
  const tier = copy.tiers[activeTier];

  return (
    <div className="slab overflow-hidden" style={{ boxShadow: "var(--shadow-window)" }}>
      {/* Window Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-rail px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-strong" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-hairline" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-hairline" aria-hidden="true" />
          <span className="ml-1.5 font-mono text-[11.5px] font-medium text-ink-secondary">
            {copy.windowTitle}
          </span>
        </div>
        <span className="badge-mono text-chime">{copy.daemonBadge}</span>
      </div>

      {/* Tier Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-inset/50 px-3.5 py-2.5">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Notification tiers"
        >
          {(["instant", "digest", "silent"] as const).map((key) => {
            const Icon = TIER_ICONS[key];
            const item = copy.tiers[key];
            const selected = key === activeTier;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTier(key)}
                className={`inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  selected
                    ? "bg-surface text-ink border border-strong"
                    : "text-ink-secondary hover:text-ink border border-transparent"
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-chime" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-[2px] bg-chime-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-chime">
            {tier.badge}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-ink-muted">
            {tier.ruleLabel}
          </span>
        </div>
      </div>

      {/* Message List Preview */}
      <div className="bg-surface p-4 sm:p-5 space-y-3">
        <p className="text-[12.5px] text-ink-secondary m-0">{tier.summary}</p>

        <div className="divide-y divide-hairline border border-hairline rounded-[2px] bg-canvas/40">
          {tier.messages.map((msg, idx) => (
            <div
              key={`${activeTier}-${idx}`}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 py-3"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[12.5px] font-semibold text-ink">{msg.from}</span>
                  <span className="rounded-[1px] border border-hairline bg-surface px-1.5 py-[1px] font-mono text-[10.5px] text-chime">
                    {msg.tag}
                  </span>
                </div>
                <div className="text-[13px] font-medium text-ink truncate">{msg.subject}</div>
                <div className="text-[12px] text-ink-secondary truncate">{msg.snippet}</div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                  {msg.time}
                </span>
                <span className="rounded-[1px] bg-inset px-1.5 py-0.5 font-mono text-[10.5px] text-ink-secondary">
                  {msg.pipeline}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          {copy.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[2px] border border-hairline bg-canvas px-3 py-2 space-y-0.5"
            >
              <div className="font-mono text-[10.5px] text-ink-muted">{metric.label}</div>
              <div className="font-mono text-[13px] font-semibold text-ink tabular-nums">
                {metric.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
