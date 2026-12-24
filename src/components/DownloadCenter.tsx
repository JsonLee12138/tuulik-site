import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { SiteCopy } from "../i18n";
import { renderInlineMarkdown } from "../lib/inline-markdown";
import {
  detectPlatformAsync,
  detectPlatformSync,
  pickRecommendedArtifact,
  pickSiblingArtifacts,
  type DetectedArch,
  type DetectedOs,
} from "../lib/platform-detect";
import {
  formatBytes,
  refreshLatestReleases,
  type NormalizedRelease,
  type ReleasesPayload,
} from "../lib/releases-client";
import { isBetaNewerThanStable } from "../lib/releases-core";
import InstallCommand from "./InstallCommand";

interface DownloadCenterProps {
  copy: SiteCopy["downloadPage"];
  installCopy: SiteCopy["home"]["install"];
  initialData: ReleasesPayload;
  downloadHref: string;
}

const OS_LABELS: Record<DetectedOs, string> = {
  macos: "macOS",
  windows: "Windows",
  linux: "Linux",
};

function parseOsHash(hash: string): DetectedOs | null {
  const clean = hash.replace(/^#/, "").toLowerCase();
  if (clean === "macos" || clean === "windows" || clean === "linux") {
    return clean;
  }
  return null;
}

export default function DownloadCenter({
  copy,
  installCopy,
  initialData,
  downloadHref,
}: DownloadCenterProps) {
  const [data, setData] = useState<ReleasesPayload>(initialData);
  const [channel, setChannel] = useState<"stable" | "beta">(initialData.stable ? "stable" : "beta");
  const [osTab, setOsTab] = useState<DetectedOs>("macos");
  const [selectedArch, setSelectedArch] = useState<DetectedArch>("aarch64");
  const [detectionSource, setDetectionSource] =
    useState<keyof SiteCopy["downloadPage"]["sourceLabels"]>("default");
  const [showAll, setShowAll] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const userOverrodeSelectionRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const hashOs = parseOsHash(window.location.hash);
    if (hashOs) {
      userOverrodeSelectionRef.current = true;
      setOsTab(hashOs);
      setSelectedArch(hashOs === "macos" ? "aarch64" : "x86_64");
    } else {
      const syncPlatform = detectPlatformSync();
      setOsTab(syncPlatform.os);
      setSelectedArch(syncPlatform.arch);
      setDetectionSource(syncPlatform.source);
    }

    detectPlatformAsync().then((asyncPlatform) => {
      if (cancelled) return;
      if (!userOverrodeSelectionRef.current) {
        setOsTab(asyncPlatform.os);
        setSelectedArch(asyncPlatform.arch);
        setDetectionSource(asyncPlatform.source);
      }
    });

    refreshLatestReleases(initialData).then((fresh) => {
      if (!cancelled) {
        setData(fresh);
      }
    });

    const onHashChange = () => {
      const next = parseOsHash(window.location.hash);
      if (next) {
        userOverrodeSelectionRef.current = true;
        setOsTab(next);
        setSelectedArch(next === "macos" ? "aarch64" : "x86_64");
      }
    };
    window.addEventListener("hashchange", onHashChange);

    return () => {
      cancelled = true;
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [initialData]);

  const showBetaChannel = isBetaNewerThanStable(data.stable, data.beta);
  const effectiveChannel: "stable" | "beta" =
    channel === "beta" && showBetaChannel ? "beta" : data.stable ? "stable" : "beta";
  const activeRelease: NormalizedRelease | null =
    effectiveChannel === "beta" ? (data.beta ?? data.stable) : (data.stable ?? data.beta);
  const artifacts = activeRelease?.downloads[osTab] ?? [];
  const recommended = pickRecommendedArtifact(artifacts, osTab, selectedArch);
  const siblings = pickSiblingArtifacts(artifacts, recommended, selectedArch);
  const guideSteps = copy.guide.os[osTab];

  const handleCopyCommand = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      window.setTimeout(() => setCopiedCmd((prev) => (prev === cmd ? null : prev)), 1800);
    } catch {
      setCopiedCmd(null);
    }
  };

  return (
    <div className="relative flex flex-col gap-8">
      {/* Hidden anchor targets for #macos / #windows / #linux */}
      <span id="macos" className="sr-only" />
      <span id="windows" className="sr-only" />
      <span id="linux" className="sr-only" />

      {/* Channel & Metadata Bar */}
      <div className="card border border-hairline p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-hairline bg-canvas p-1 self-start">
          {data.stable && (
            <button
              type="button"
              onClick={() => setChannel("stable")}
              className={`px-4 py-1.5 rounded-full font-mono text-[12.5px] font-medium cursor-pointer transition-colors ${
                effectiveChannel === "stable"
                  ? "bg-brand-fill text-brand-on"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {copy.channelStable} ({data.stable.tag})
            </button>
          )}
          {showBetaChannel && data.beta && (
            <button
              type="button"
              onClick={() => setChannel("beta")}
              className={`px-4 py-1.5 rounded-full font-mono text-[12.5px] font-medium cursor-pointer transition-colors ${
                effectiveChannel === "beta"
                  ? "bg-brand-fill text-brand-on"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {copy.channelBeta} ({data.beta.tag})
            </button>
          )}
        </div>

        {activeRelease && (
          <div className="flex flex-wrap items-center gap-4 text-[13px] font-mono text-ink-secondary">
            <span>
              {copy.publishedLabel}: {activeRelease.publishedAt.slice(0, 10)}
            </span>
            <a
              href={activeRelease.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink no-underline hover:underline underline-offset-4"
            >
              <span>{copy.releaseNotesBtn}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {/* Primary OS & Arch Selector + Installers */}
      <div className="card overflow-hidden border border-hairline">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-canvas/70 px-5 py-3.5 sm:px-6">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-hairline bg-surface p-1"
            role="tablist"
            aria-label="Operating system"
          >
            {(["macos", "windows", "linux"] as const).map((os) => (
              <button
                key={os}
                type="button"
                role="tab"
                aria-selected={os === osTab}
                onClick={() => {
                  userOverrodeSelectionRef.current = true;
                  setOsTab(os);
                  setSelectedArch(os === "macos" ? "aarch64" : "x86_64");
                }}
                className={`px-4 py-1.5 rounded-full text-[13.5px] font-medium cursor-pointer transition-colors ${
                  os === osTab
                    ? "bg-elevated text-ink shadow-sm border border-hairline"
                    : "text-ink-secondary hover:text-ink border border-transparent"
                }`}
              >
                {OS_LABELS[os]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(["aarch64", "x86_64"] as const).map((arch) => (
              <button
                key={arch}
                type="button"
                onClick={() => {
                  userOverrodeSelectionRef.current = true;
                  setSelectedArch(arch);
                }}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[12px] cursor-pointer transition-colors ${
                  arch === selectedArch
                    ? "bg-brand-fill text-brand-on font-medium"
                    : "border border-hairline bg-canvas text-ink-secondary hover:text-ink"
                }`}
              >
                {copy.archLabels[arch]}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 bg-canvas">
          {recommended ? (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 rounded-[22px] border border-strong bg-surface p-6">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-hairline bg-canvas px-3 py-0.5 text-[12px] font-medium text-ink">
                    {copy.recommendedBadge}
                  </span>
                  <span className="font-mono text-[12px] text-ink-muted">
                    {copy.detectedLabel}: {copy.sourceLabels[detectionSource]}
                  </span>
                </div>
                <div className="text-[20px] font-semibold text-ink">{recommended.label}</div>
                <div className="font-mono text-[13px] text-ink-secondary truncate">
                  {recommended.filename} · {formatBytes(recommended.size)}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a href={recommended.url} className="btn-primary no-underline">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.downloadBtn}</span>
                </a>
                {recommended.sha256Url && (
                  <a
                    href={recommended.sha256Url}
                    className="btn-secondary px-4 font-mono text-[13px] no-underline"
                  >
                    .sha256
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-[20px] border border-hairline bg-surface p-5 text-[14px] text-ink-secondary">
              {copy.noArtifacts}
            </div>
          )}

          {siblings.length > 0 && (
            <div className="space-y-3">
              <div className="text-[13px] font-medium text-ink-secondary">
                {copy.otherFormatsLabel}
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {siblings.map((item) => (
                  <a
                    key={item.filename}
                    href={item.url}
                    className="rounded-[18px] border border-hairline bg-surface px-4 py-3.5 flex items-center justify-between gap-3 no-underline hover:border-strong transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-ink truncate">
                        {item.label}
                      </div>
                      <div className="font-mono text-[12px] text-ink-muted tabular-nums mt-0.5">
                        {item.format} · {formatBytes(item.size)}
                      </div>
                    </div>
                    <Download className="h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Collapsible CLI installer for power users */}
          <details id="cli" className="group pt-2 scroll-mt-24">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-[13.5px] font-medium text-ink-secondary hover:text-ink select-none [&::-webkit-details-marker]:hidden">
              <ChevronDown
                className="h-4 w-4 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
              <span>{copy.cliToggleLabel}</span>
            </summary>
            <div className="pt-3 space-y-2.5">
              <div className="text-[13px] text-ink-secondary">{installCopy.commandLabel}</div>
              <InstallCommand
                copy={installCopy}
                initialData={data}
                downloadHref={downloadHref}
                showAllPackagesLink={false}
              />
            </div>
          </details>

          {/* Toggle full platform matrix */}
          {activeRelease && (
            <div className="pt-4 border-t border-hairline">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-secondary hover:text-ink cursor-pointer"
              >
                {showAll ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{showAll ? copy.allPlatformsToggleHide : copy.allPlatformsToggleShow}</span>
              </button>

              {showAll && (
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  {(["macos", "windows", "linux"] as const).map((os) => (
                    <div
                      key={os}
                      className="rounded-[20px] border border-hairline bg-surface p-5 space-y-3"
                    >
                      <div className="text-[14px] font-semibold text-ink border-b border-hairline pb-2">
                        {OS_LABELS[os]}
                      </div>
                      <ul className="list-none p-0 space-y-2">
                        {activeRelease.downloads[os].map((asset) => (
                          <li
                            key={asset.filename}
                            className="flex items-center justify-between gap-2 text-[13px]"
                          >
                            <a
                              href={asset.url}
                              className="text-ink no-underline hover:underline underline-offset-4 truncate"
                              title={asset.filename}
                            >
                              {asset.arch} · {asset.format}
                            </a>
                            <span className="font-mono text-[12px] text-ink-muted shrink-0 tabular-nums">
                              {formatBytes(asset.size)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 3-Step Installation Guide for Selected OS */}
      <section className="card p-6 sm:p-8 space-y-6 border border-hairline">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-ink">
            {copy.guide.title} · {OS_LABELS[osTab]}
          </h2>
        </div>

        <ol className="list-none p-0 grid gap-5 md:grid-cols-3">
          {guideSteps.map((step, idx) => (
            <li
              key={step.title}
              className="rounded-[20px] border border-hairline bg-canvas p-5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-fill text-brand-on font-mono text-[12px] font-semibold">
                  {idx + 1}
                </div>
                <h3 className="text-[16px] font-semibold text-ink">{step.title}</h3>
                <p className="text-[14px] leading-[1.6] text-ink-secondary">{step.body}</p>
              </div>

              {step.commands && step.commands.length > 0 && (
                <div className="space-y-2 pt-2">
                  {step.commands.map((command) => (
                    <div
                      key={command}
                      className="rounded-xl border border-hairline bg-surface p-3 flex flex-col gap-2"
                    >
                      <code className="block w-full font-mono text-[12px] text-ink overflow-x-auto whitespace-nowrap tuulik-scroll select-all">
                        {command}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopyCommand(command)}
                        aria-label={copy.guide.copyCommand}
                        className="inline-flex h-7 items-center gap-1 self-end rounded-full border border-hairline bg-canvas px-2.5 text-[11.5px] font-medium text-ink hover:bg-subtle cursor-pointer"
                      >
                        {copiedCmd === command ? (
                          <>
                            <Check className="h-3 w-3" aria-hidden="true" />
                            <span>{copy.guide.copiedCommand}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>{copy.guide.copyCommand}</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Verification + Mobile Roadmap */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card p-6 sm:p-7 space-y-3.5 border border-hairline">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-canvas border border-hairline text-ink">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-[18px] font-semibold text-ink">{copy.verifyTitle}</h2>
          </div>
          <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
            {renderInlineMarkdown(copy.verifyBody)}
          </p>
          {activeRelease?.sha256sumsUrl && (
            <a
              href={activeRelease.sha256sumsUrl}
              className="btn-secondary h-10 px-5 font-mono text-[12.5px] no-underline"
            >
              {copy.checksumBtn}
            </a>
          )}
        </div>

        <div className="card p-6 sm:p-7 space-y-3.5 border border-hairline">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-canvas border border-hairline text-ink">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-[18px] font-semibold text-ink">{copy.mobileRoadmapTitle}</h2>
            </div>
            <span className="rounded-full border border-hairline bg-canvas px-3 py-0.5 text-[12px] text-ink-secondary">
              {copy.mobileRoadmapBadge}
            </span>
          </div>
          <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
            {copy.mobileRoadmapBody}
          </p>
          <ul className="list-none p-0 space-y-1.5 text-[13.5px] text-ink-secondary">
            {copy.mobileTargets.map((target) => (
              <li key={target} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-ink shrink-0"
                  aria-hidden="true"
                />
                <span>{target}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
