import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";
import type { SiteCopy } from "../i18n";
import { detectPlatformSync } from "../lib/platform-detect";
import { refreshLatestReleases, type ReleasesPayload } from "../lib/releases-client";

type TabKey = "unix" | "windows";

interface InstallCommandProps {
  copy: SiteCopy["home"]["install"];
  initialData: ReleasesPayload;
  downloadHref: string;
  showAllPackagesLink?: boolean;
}

const STABLE_COMMANDS: Record<TabKey, string> = {
  unix: "curl -fsSL https://tuulik-updates.jsonlee12138.com/install.sh | sh",
  windows: "irm https://tuulik-updates.jsonlee12138.com/install.ps1 | iex",
};

const BETA_COMMANDS: Record<TabKey, string> = {
  unix: "curl -fsSL https://tuulik-updates.jsonlee12138.com/install.sh | sh -s -- --channel beta",
  windows:
    "$env:TUULIK_CHANNEL='beta'; irm https://tuulik-updates.jsonlee12138.com/install.ps1 | iex",
};

export default function InstallCommand({
  copy,
  initialData,
  downloadHref,
  showAllPackagesLink = true,
}: InstallCommandProps) {
  const [data, setData] = useState<ReleasesPayload>(initialData);
  const [activeTab, setActiveTab] = useState<TabKey>("unix");
  const [detectedTab, setDetectedTab] = useState<TabKey>("unix");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const os = detectPlatformSync().os;
    const tab: TabKey = os === "windows" ? "windows" : "unix";
    setActiveTab(tab);
    setDetectedTab(tab);

    refreshLatestReleases(initialData).then((fresh) => {
      if (!cancelled) {
        setData(fresh);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [initialData]);

  const useBeta = !data.stable && Boolean(data.beta);
  const cmd = (useBeta ? BETA_COMMANDS : STABLE_COMMANDS)[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-[20px] border border-hairline bg-surface overflow-hidden text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-2.5">
        <div className="flex items-center gap-1" role="tablist" aria-label={copy.commandLabel}>
          {(["unix", "windows"] as const).map((key) => {
            const active = key === activeTab;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(key);
                  setCopied(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-elevated text-ink border border-hairline shadow-sm"
                    : "text-ink-secondary hover:text-ink border border-transparent"
                }`}
              >
                <span>{copy.tabs[key]}</span>
                {key === detectedTab && (
                  <span className="hidden sm:inline rounded-full bg-subtle px-1.5 py-0.5 text-[11px] text-ink-secondary">
                    {copy.detectedTag}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {showAllPackagesLink && (
          <a
            href={downloadHref}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-secondary no-underline hover:text-ink transition-colors"
          >
            <span>{copy.allPackages}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-canvas px-4 py-3.5 min-w-0">
        <div className="flex items-center gap-2.5 overflow-x-auto tuulik-scroll min-w-0 w-full">
          <Terminal className="h-4 w-4 shrink-0 text-ink-secondary" aria-hidden="true" />
          <code className="font-mono text-[13px] text-ink whitespace-nowrap select-all">{cmd}</code>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="btn-secondary h-9 px-4 text-[13px] shrink-0 self-end sm:self-auto"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.copied}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.copy}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
