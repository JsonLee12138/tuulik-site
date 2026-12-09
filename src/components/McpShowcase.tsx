import { useState } from "react";
import { Lock, ShieldCheck, Wrench } from "lucide-react";
import type { SiteCopy } from "../i18n";

interface McpShowcaseProps {
  copy: SiteCopy["safety"]["mcp"];
}

const LEVEL_STYLES: Record<"L1" | "L2" | "L3", { dot: string; badge: string }> = {
  L1: {
    dot: "bg-safe",
    badge: "bg-safe-soft text-safe",
  },
  L2: {
    dot: "bg-breeze",
    badge: "bg-breeze-soft text-breeze",
  },
  L3: {
    dot: "bg-instant",
    badge: "bg-instant-soft text-instant",
  },
};

export default function McpShowcase({ copy }: McpShowcaseProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = copy.tiers[selectedIdx] ?? copy.tiers[0];
  const style = LEVEL_STYLES[current.level];

  return (
    <div className="card-paper overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-5 py-4 sm:px-6">
        <div className="space-y-1">
          <div className="text-[12px] font-medium text-breeze">{copy.eyebrow}</div>
          <h3 className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.015em] text-ink m-0">
            {copy.title}
          </h3>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-hairline bg-canvas p-1"
          role="tablist"
          aria-label="MCP permission tiers"
        >
          {copy.tiers.map((tier, idx) => {
            const active = idx === selectedIdx;
            const tierStyle = LEVEL_STYLES[tier.level];
            return (
              <button
                key={tier.level}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIdx(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-surface text-ink shadow-sm border border-hairline"
                    : "text-ink-secondary hover:text-ink border border-transparent"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${tierStyle.dot}`} aria-hidden="true" />
                <span className="font-mono font-semibold">{tier.level}</span>
                <span>{tier.badge}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="space-y-4 min-w-0">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${style.badge}`}
            >
              {current.level === "L1" ? (
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              ) : current.level === "L2" ? (
                <Wrench className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Lock className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
            <span className="text-[16px] font-semibold text-ink">{current.title}</span>
          </div>

          <p className="text-[14px] leading-[1.7] text-ink-secondary m-0">{current.summary}</p>

          <div className="flex flex-wrap gap-2 pt-1">
            {current.tools.map((tool) => (
              <code
                key={tool}
                className="rounded-lg border border-hairline bg-subtle/60 px-2.5 py-1 font-mono text-[12px] text-ink"
              >
                {tool}
              </code>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-code text-[#e4e4e7] border border-white/10 overflow-hidden shadow-inner">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] font-mono text-[#a1a1aa]">
            <span>tuulik mcp · stdio</span>
            <span>JSON-RPC 2.0</span>
          </div>
          <pre className="m-0 p-4 sm:p-5 font-mono text-[12px] leading-[1.65] overflow-x-auto tuulik-scroll">
            <code>{current.sampleJson}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
