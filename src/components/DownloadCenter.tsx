import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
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

interface DownloadCenterProps {
  copy: SiteCopy["downloadPage"];
  initialData: ReleasesPayload;
}

const OS_LABELS: Record<DetectedOs, string> = {
  macos: "macOS",
  linux: "Linux",
  windows: "Windows",
};

export default function DownloadCenter({ copy, initialData }: DownloadCenterProps) {
  const [data, setData] = useState<ReleasesPayload>(initialData);
  const [channel, setChannel] = useState<"stable" | "beta">(initialData.stable ? "stable" : "beta");
  const [osTab, setOsTab] = useState<DetectedOs>("macos");
  const [selectedArch, setSelectedArch] = useState<DetectedArch>("aarch64");
  const [detectionSource, setDetectionSource] =
    useState<keyof SiteCopy["downloadPage"]["sourceLabels"]>("default");
  const [showAll, setShowAll] = useState(false);
  const userOverrodeSelectionRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const syncPlatform = detectPlatformSync();
    setOsTab(syncPlatform.os);
    setSelectedArch(syncPlatform.arch);
    setDetectionSource(syncPlatform.source);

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

    return () => {
      cancelled = true;
    };
  }, [initialData]);

  const activeRelease: NormalizedRelease | null =
    channel === "beta" ? (data.beta ?? data.stable) : (data.stable ?? data.beta);
  const artifacts = activeRelease?.downloads[osTab] ?? [];
  const recommended = pickRecommendedArtifact(artifacts, osTab, selectedArch);
  const siblings = pickSiblingArtifacts(artifacts, recommended, selectedArch);

  return (
    <div className="space-y-6">
      {/* Channel & Metadata Pill Bar */}
      <div className="card-paper p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-hairline bg-canvas p-1 self-start">
          {data.stable && (
            <button
              type="button"
              onClick={() => setChannel("stable")}
              className={`px-3.5 py-1.5 rounded-full font-mono text-[12px] font-medium cursor-pointer transition-colors ${
                channel === "stable"
                  ? "bg-brand-fill text-brand-on"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {copy.channelStable} ({data.stable.tag})
            </button>
          )}
          {data.beta && (
            <button
              type="button"
              onClick={() => setChannel("beta")}
              className={`px-3.5 py-1.5 rounded-full font-mono text-[12px] font-medium cursor-pointer transition-colors ${
                channel === "beta"
                  ? "bg-brand-fill text-brand-on"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {copy.channelBeta} ({data.beta.tag})
            </button>
          )}
        </div>

        {activeRelease && (
          <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-mono text-ink-secondary">
            <span>
              {copy.publishedLabel}: {activeRelease.publishedAt.slice(0, 10)}
            </span>
            <a
              href={activeRelease.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-breeze no-underline hover:underline"
            >
              <span>{copy.releaseNotesBtn}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {/* Primary OS & Arch Selector + Spotlight Card */}
      <div className="card-paper overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-subtle/50 px-4 py-3 sm:px-5">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-hairline bg-canvas p-1"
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
                }}
                className={`px-3.5 py-1 rounded-full text-[12.5px] font-medium cursor-pointer transition-colors ${
                  os === osTab
                    ? "bg-surface text-ink shadow-sm border border-hairline"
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
                className={`px-3 py-1 rounded-full font-mono text-[11.5px] cursor-pointer transition-colors ${
                  arch === selectedArch
                    ? "bg-breeze-soft text-breeze border border-hairline font-semibold"
                    : "border border-hairline bg-surface text-ink-secondary hover:text-ink"
                }`}
              >
                {copy.archLabels[arch]}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-6 bg-surface">
          {recommended ? (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 rounded-2xl border border-strong bg-canvas/60 p-5 sm:p-6">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-breeze-soft px-2.5 py-0.5 text-[11px] font-semibold text-breeze">
                    {copy.recommendedBadge}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {copy.detectedLabel}: {copy.sourceLabels[detectionSource]}
                  </span>
                </div>
                <div className="text-[19px] font-semibold text-ink">{recommended.label}</div>
                <div className="font-mono text-[12px] text-ink-secondary truncate">
                  {recommended.filename} · {formatBytes(recommended.size)}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={recommended.url}
                  className="btn-primary px-6 py-2.5 text-[14px] no-underline"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.downloadBtn}</span>
                </a>
                {recommended.sha256Url && (
                  <a
                    href={recommended.sha256Url}
                    className="btn-secondary px-4 py-2.5 font-mono text-[12px] no-underline"
                  >
                    .sha256
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-hairline bg-canvas p-5 text-[13.5px] text-ink-secondary">
              {copy.noArtifacts}
            </div>
          )}

          {siblings.length > 0 && (
            <div className="space-y-3">
              <div className="text-[12px] font-medium text-ink-muted">{copy.otherFormatsLabel}</div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {siblings.map((item) => (
                  <a
                    key={item.filename}
                    href={item.url}
                    className="rounded-xl border border-hairline bg-canvas/55 px-4 py-3.5 flex items-center justify-between gap-3 no-underline hover:border-strong transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-semibold text-ink truncate">
                        {item.label}
                      </div>
                      <div className="font-mono text-[11.5px] text-ink-muted tabular-nums mt-0.5">
                        {item.format} · {formatBytes(item.size)}
                      </div>
                    </div>
                    <Download className="h-4 w-4 shrink-0 text-breeze" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Toggle full platform matrix */}
          {activeRelease && (
            <div className="pt-4 border-t border-hairline">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-secondary hover:text-ink cursor-pointer"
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
                      className="rounded-xl border border-hairline bg-canvas/55 p-4 space-y-3"
                    >
                      <div className="text-[13.5px] font-semibold text-ink border-b border-hairline pb-2">
                        {OS_LABELS[os]}
                      </div>
                      <ul className="m-0 list-none p-0 space-y-2">
                        {activeRelease.downloads[os].map((asset) => (
                          <li
                            key={asset.filename}
                            className="flex items-center justify-between gap-2 text-[12.5px]"
                          >
                            <a
                              href={asset.url}
                              className="text-ink no-underline hover:text-breeze truncate"
                              title={asset.filename}
                            >
                              {asset.arch} · {asset.format}
                            </a>
                            <span className="font-mono text-[11px] text-ink-muted shrink-0 tabular-nums">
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

      {/* Verification + Mobile Roadmap */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card-paper p-6 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-safe-soft text-safe">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-[16.5px] font-semibold text-ink m-0">{copy.verifyTitle}</h2>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-ink-secondary m-0">
            {renderInlineMarkdown(copy.verifyBody)}
          </p>
          {activeRelease?.sha256sumsUrl && (
            <a
              href={activeRelease.sha256sumsUrl}
              className="btn-secondary px-4 py-2 font-mono text-[12px] no-underline"
            >
              {copy.checksumBtn}
            </a>
          )}
        </div>

        <div className="rounded-2xl border border-dashed border-strong bg-surface/65 p-6 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-breeze-soft text-breeze">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-[16.5px] font-semibold text-ink m-0">
                {copy.mobileRoadmapTitle}
              </h2>
            </div>
            <span className="pill-tag font-mono text-[11px] text-breeze">
              {copy.mobileRoadmapBadge}
            </span>
          </div>
          <p className="text-[13.5px] leading-[1.7] text-ink-secondary m-0">
            {copy.mobileRoadmapBody}
          </p>
          <ul className="m-0 list-none p-0 space-y-1.5 text-[13px] text-ink-secondary">
            {copy.mobileTargets.map((target) => (
              <li key={target} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-breeze shrink-0"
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
