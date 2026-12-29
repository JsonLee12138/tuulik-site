import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import type { SiteCopy } from "../i18n";
import { renderInlineMarkdown } from "../lib/inline-markdown";
import { refreshLatestChangelog, type ChangelogEntry } from "../lib/releases-client";
import { filterChangelogEntries, type ChangelogFilter } from "../lib/releases-core";

interface ChangelogListProps {
  copy: SiteCopy["changelogPage"];
  initialEntries: ChangelogEntry[];
}

export default function ChangelogList({ copy, initialEntries }: ChangelogListProps) {
  const [entries, setEntries] = useState<ChangelogEntry[]>(initialEntries);
  const [filter, setFilter] = useState<ChangelogFilter>("stable");

  useEffect(() => {
    let cancelled = false;
    refreshLatestChangelog(initialEntries).then(({ entries: next }) => {
      if (!cancelled) {
        setEntries(next);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [initialEntries]);

  const stableCount = entries.filter((entry) => !entry.prerelease).length;
  const betaCount = entries.filter((entry) => entry.prerelease).length;
  const visibleEntries = filterChangelogEntries(entries, filter);

  const tabs: ReadonlyArray<{ key: ChangelogFilter; label: string; count: number }> = [
    { key: "stable", label: copy.filterStable, count: stableCount },
    { key: "all", label: copy.filterAll, count: entries.length },
    { key: "beta", label: copy.filterBeta, count: betaCount },
  ];

  return (
    <div className="space-y-6">
      {entries.length > 0 && betaCount > 0 && (
        <div className="flex justify-start">
          <div
            role="tablist"
            aria-label={copy.title}
            className="inline-flex flex-wrap items-center rounded-full border border-hairline bg-surface p-1 gap-0.5"
          >
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-elevated text-ink font-semibold shadow-sm"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? "text-ink-secondary" : "text-ink-muted"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {visibleEntries.length === 0 ? (
        <div className="card p-6 text-[15px] text-ink-secondary border border-hairline">
          {copy.emptyState}
        </div>
      ) : (
        <div className="space-y-8">
          {visibleEntries.map((entry) => {
            const hasSections =
              entry.sections.features.length > 0 ||
              entry.sections.fixes.length > 0 ||
              entry.sections.improvements.length > 0;

            return (
              <article
                key={entry.tag}
                className="grid gap-4 md:grid-cols-[210px_1fr] md:gap-8 items-start"
              >
                {/* Left Timeline Meta */}
                <div className="md:sticky md:top-20 space-y-2 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-mono text-[22px] font-semibold tracking-[-0.02em] text-ink tabular-nums">
                      {entry.tag}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-medium ${
                        entry.prerelease
                          ? "bg-surface text-ink-secondary border border-hairline"
                          : "bg-brand-fill text-brand-on"
                      }`}
                    >
                      {entry.prerelease ? copy.prereleaseBadge : copy.stableBadge}
                    </span>
                  </div>
                  <div className="font-mono text-[13px] text-ink-muted tabular-nums">
                    {entry.date}
                  </div>
                  <div>
                    <a
                      href={entry.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink no-underline hover:underline underline-offset-4"
                    >
                      <span>{copy.viewOnGithub}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Right Notes Card */}
                <div className="card p-6 sm:p-8 space-y-5 border border-hairline">
                  {hasSections ? (
                    <div className="space-y-5">
                      {(["features", "fixes", "improvements"] as const).map((secKey) => {
                        const items = entry.sections[secKey];
                        if (items.length === 0) return null;
                        return (
                          <div key={secKey} className="space-y-2.5">
                            <div className="inline-flex items-center rounded-full border border-hairline bg-canvas px-3 py-0.5 text-[12px] font-semibold text-ink">
                              {copy.sectionLabels[secKey]}
                            </div>
                            <ul className="list-none p-0 space-y-2 text-[15px] leading-[1.65] text-ink-secondary">
                              {items.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span
                                    className="mt-2.5 h-1.5 w-1.5 rounded-full bg-ink shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{renderInlineMarkdown(item)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-[14.5px] text-ink-secondary">
                      <a
                        href={entry.releaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink no-underline hover:underline underline-offset-4"
                      >
                        {copy.viewOnGithub} ↗
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
