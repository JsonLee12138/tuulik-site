import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import type { SiteCopy } from "../i18n";
import { renderInlineMarkdown } from "../lib/inline-markdown";
import { refreshLatestChangelog, type ChangelogEntry } from "../lib/releases-client";

interface ChangelogListProps {
  copy: SiteCopy["changelogPage"];
  initialEntries: ChangelogEntry[];
}

export default function ChangelogList({ copy, initialEntries }: ChangelogListProps) {
  const [entries, setEntries] = useState<ChangelogEntry[]>(initialEntries);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    refreshLatestChangelog(initialEntries).then(({ entries: next, live }) => {
      if (!cancelled) {
        setEntries(next);
        setIsLive(live);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [initialEntries]);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <span className="pill-tag text-breeze">
          <span className="h-1.5 w-1.5 rounded-full bg-safe" aria-hidden="true" />
          <span>{isLive ? copy.liveSyncedBadge : copy.bundledBadge}</span>
        </span>
      </div>

      {entries.length === 0 ? (
        <div className="card-paper p-6 text-[14px] text-ink-secondary">{copy.emptyState}</div>
      ) : (
        <div className="space-y-8">
          {entries.map((entry) => {
            const hasSections =
              entry.sections.features.length > 0 ||
              entry.sections.fixes.length > 0 ||
              entry.sections.improvements.length > 0;

            return (
              <article
                key={entry.tag}
                className="grid gap-4 md:grid-cols-[190px_1fr] md:gap-8 items-start"
              >
                {/* Left Timeline Meta */}
                <div className="md:sticky md:top-20 space-y-2 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-mono text-[17px] font-semibold text-ink m-0 tabular-nums">
                      {entry.tag}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        entry.prerelease
                          ? "bg-subtle text-ink-secondary border border-hairline"
                          : "bg-safe-soft text-safe"
                      }`}
                    >
                      {entry.prerelease ? copy.prereleaseBadge : copy.stableBadge}
                    </span>
                  </div>
                  <div className="font-mono text-[12px] text-ink-muted tabular-nums">
                    {entry.date}
                  </div>
                  <div>
                    <a
                      href={entry.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-breeze no-underline hover:underline"
                    >
                      <span>{copy.viewOnGithub}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Right Notes Card */}
                <div className="card-paper p-5 sm:p-7 space-y-5">
                  {hasSections ? (
                    <div className="space-y-5">
                      {(["features", "fixes", "improvements"] as const).map((secKey) => {
                        const items = entry.sections[secKey];
                        if (items.length === 0) return null;
                        return (
                          <div key={secKey} className="space-y-2.5">
                            <div className="inline-flex items-center rounded-full bg-subtle px-2.5 py-0.5 text-[11px] font-semibold text-breeze">
                              {copy.sectionLabels[secKey]}
                            </div>
                            <ul className="m-0 list-none p-0 space-y-2 text-[14px] leading-[1.65] text-ink-secondary">
                              {items.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span
                                    className="mt-2 h-1.5 w-1.5 rounded-full bg-breeze shrink-0"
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
                    <div className="text-[13.5px] text-ink-secondary">
                      <a
                        href={entry.releaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-breeze no-underline hover:underline"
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
