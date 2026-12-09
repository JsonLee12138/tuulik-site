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
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <span className="badge-mono text-chime">
          {isLive ? copy.liveSyncedBadge : copy.bundledBadge}
        </span>
      </div>

      {entries.length === 0 ? (
        <div className="slab p-6 text-[13.5px] text-ink-secondary">{copy.emptyState}</div>
      ) : (
        <div className="space-y-5">
          {entries.map((entry) => {
            const hasSections =
              entry.sections.features.length > 0 ||
              entry.sections.fixes.length > 0 ||
              entry.sections.improvements.length > 0;

            return (
              <article key={entry.tag} className="slab p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-mono text-[18px] font-bold text-ink m-0 tabular-nums">
                      {entry.tag}
                    </h2>
                    <span
                      className={`rounded-[2px] px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                        entry.prerelease
                          ? "bg-inset text-ink-secondary border border-hairline"
                          : "bg-chime-soft text-chime"
                      }`}
                    >
                      {entry.prerelease ? copy.prereleaseBadge : copy.stableBadge}
                    </span>
                    <span className="font-mono text-[12px] text-ink-muted tabular-nums">
                      {entry.date}
                    </span>
                  </div>

                  <a
                    href={entry.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-chime no-underline hover:underline"
                  >
                    <span>{copy.viewOnGithub}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {hasSections && (
                  <div className="grid gap-4 md:grid-cols-3">
                    {(["features", "fixes", "improvements"] as const).map((secKey) => {
                      const items = entry.sections[secKey];
                      if (items.length === 0) return null;
                      return (
                        <div key={secKey} className="space-y-2 md:col-span-3">
                          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-chime">
                            {copy.sectionLabels[secKey]}
                          </div>
                          <ul className="m-0 list-none p-0 space-y-1.5 text-[13.5px] text-ink-secondary">
                            {items.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-chime"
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
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
