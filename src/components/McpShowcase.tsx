import { useState } from "react";
import { Lock, ShieldCheck, Wrench } from "lucide-react";
import type { SiteCopy } from "../i18n";

interface McpShowcaseProps {
  copy: SiteCopy["safety"]["mcp"];
}

export default function McpShowcase({ copy }: McpShowcaseProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = copy.tiers[selectedIdx] ?? copy.tiers[0];

  return (
    <div className="slab overflow-hidden mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-inset/60 px-4 py-3">
        <div className="space-y-0.5">
          <div className="font-mono text-[11px] font-semibold text-chime uppercase tracking-wider">
            {copy.eyebrow}
          </div>
          <h3 className="text-[17px] sm:text-[19px] font-bold text-ink m-0">{copy.title}</h3>
        </div>
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="MCP permission tiers"
        >
          {copy.tiers.map((tier, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={tier.level}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIdx(idx)}
                className={`inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 font-mono text-[11.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-surface text-ink border border-strong"
                    : "text-ink-secondary hover:text-ink border border-transparent"
                }`}
              >
                <span className="text-chime font-semibold">{tier.level}</span>
                <span>{tier.badge}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div className="space-y-3 min-w-0">
          <div className="flex items-center gap-2">
            {current.level === "L1" ? (
              <ShieldCheck className="h-4 w-4 text-chime shrink-0" aria-hidden="true" />
            ) : current.level === "L2" ? (
              <Wrench className="h-4 w-4 text-chime shrink-0" aria-hidden="true" />
            ) : (
              <Lock className="h-4 w-4 text-chime shrink-0" aria-hidden="true" />
            )}
            <span className="text-[15px] font-semibold text-ink">{current.title}</span>
          </div>
          <p className="text-[13.5px] leading-relaxed text-ink-secondary m-0">{current.summary}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {current.tools.map((tool) => (
              <code
                key={tool}
                className="rounded-[2px] border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11.5px] text-ink"
              >
                {tool}
              </code>
            ))}
          </div>
        </div>

        <pre className="m-0 rounded-[2px] border border-hairline bg-canvas p-3.5 font-mono text-[11.5px] leading-relaxed text-ink overflow-x-auto tuulik-scroll">
          <code>{current.sampleJson}</code>
        </pre>
      </div>
    </div>
  );
}
