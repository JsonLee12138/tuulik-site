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
      {/* Channel & Platform Bar */}
      <div className="slab p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {data.stable && (
            <button
              type="button"
              onClick={() => setChannel("stable")}
              className={`px-3 py-1.5 rounded-[2px] font-mono text-[12px] font-medium cursor-pointer transition-colors ${
                channel === "stable"
                  ? "bg-chime-fill text-chime-on"
                  : "border border-hairline bg-canvas text-ink-secondary hover:text-ink"
              }`}
            >
              {copy.channelStable} ({data.stable.tag})
            </button>
          )}
          {data.beta && (
            <button
              type="button"
              onClick={() => setChannel("beta")}
              className={`px-3 py-1.5 rounded-[2px] font-mono text-[12px] font-medium cursor-pointer transition-colors ${
                channel === "beta"
                  ? "bg-chime-fill text-chime-on"
                  : "border border-hairline bg-canvas text-ink-secondary hover:text-ink"
              }`}
            >
              {copy.channelBeta} ({data.beta.tag})
            </button>
          )}
        </div>

        {activeRelease && (
          <div className="flex flex-wrap items-center gap-3 text-[12px] font-mono text-ink-secondary">
            <span>
              {copy.publishedLabel}: {activeRelease.publishedAt.slice(0, 10)}
            </span>
            <a
              href={activeRelease.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-chime no-underline hover:underline"
            >
              <span>{copy.releaseNotesBtn}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {/* Primary OS & Arch Selector + Recommended Card */}
      <div className="slab overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-inset/60 px-4 py-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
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
                className={`px-3 py-1.5 rounded-[2px] text-[12.5px] font-medium cursor-pointer transition-colors ${
                  os === osTab
                    ? "bg-surface text-ink border border-strong"
                    : "text-ink-secondary hover:text-ink border border-transparent"
                }`}
              >
                {OS_LABELS[os]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {(["aarch64", "x86_64"] as const).map((arch) => (
              <button
                key={arch}
                type="button"
                onClick={() => {
                  userOverrodeSelectionRef.current = true;
                  setSelectedArch(arch);
                }}
                className={`px-2.5 py-1 rounded-[2px] font-mono text-[11px] cursor-pointer transition-colors ${
                  arch === selectedArch
                    ? "bg-chime-soft text-chime border border-strong font-semibold"
                    : "border border-hairline bg-surface text-ink-secondary hover:text-ink"
                }`}
              >
                {copy.archLabels[arch]}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5 bg-surface">
          {recommended ? (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border border-strong bg-canvas/50 rounded-[2px] p-4 sm:p-5">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-[2px] bg-chime-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold text-chime">
                    {copy.recommendedBadge}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {copy.detectedLabel}: {copy.sourceLabels[detectionSource]}
                  </span>
                </div>
                <div className="text-[17px] font-bold text-ink">{recommended.label}</div>
                <div className="font-mono text-[12px] text-ink-secondary truncate">
                  {recommended.filename} · {formatBytes(recommended.size)}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={recommended.url}
                  className="btn-primary px-5 py-2.5 text-[13.5px] no-underline"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.downloadBtn}</span>
                </a>
                {recommended.sha256Url && (
                  <a
                    href={recommended.sha256Url}
                    className="btn-secondary px-3 py-2.5 font-mono text-[11.5px] no-underline"
                  >
                    .sha256
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-[2px] border border-hairline bg-canvas p-4 text-[13px] text-ink-secondary">
              {copy.noArtifacts}
            </div>
          )}

          {siblings.length > 0 && (
            <div className="space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                {copy.otherFormatsLabel}
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {siblings.map((item) => (
                  <a
                    key={item.filename}
                    href={item.url}
                    className="rounded-[2px] border border-hairline bg-canvas/50 px-3.5 py-3 flex items-center justify-between gap-3 no-underline hover:border-strong transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-ink truncate">
                        {item.label}
                      </div>
                      <div className="font-mono text-[11px] text-ink-muted tabular-nums">
                        {item.format} · {formatBytes(item.size)}
                      </div>
                    </div>
                    <Download className="h-4 w-4 shrink-0 text-chime" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Toggle full platform matrix */}
          {activeRelease && (
            <div className="pt-2 border-t border-hairline">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-secondary hover:text-ink cursor-pointer"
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
                      className="rounded-[2px] border border-hairline bg-canvas/50 p-3.5 space-y-2.5"
                    >
                      <div className="text-[13px] font-semibold text-ink border-b border-hairline pb-2">
                        {OS_LABELS[os]}
                      </div>
                      <ul className="m-0 list-none p-0 space-y-2">
                        {activeRelease.downloads[os].map((asset) => (
                          <li
                            key={asset.filename}
                            className="flex items-center justify-between gap-2 text-[12px]"
                          >
                            <a
                              href={asset.url}
                              className="text-ink no-underline hover:text-chime truncate"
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
        <div className="slab p-5 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-chime shrink-0" aria-hidden="true" />
            <h2 className="text-[16px] font-bold text-ink m-0">{copy.verifyTitle}</h2>
          </div>
          <p className="text-[13px] leading-relaxed text-ink-secondary m-0">
            {renderInlineMarkdown(copy.verifyBody)}
          </p>
          {activeRelease?.sha256sumsUrl && (
            <a
              href={activeRelease.sha256sumsUrl}
              className="btn-secondary px-3.5 py-2 font-mono text-[12px] no-underline"
            >
              {copy.checksumBtn}
            </a>
          )}
        </div>

        <div className="slab p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-chime shrink-0" aria-hidden="true" />
              <h2 className="text-[16px] font-bold text-ink m-0">{copy.mobileRoadmapTitle}</h2>
            </div>
            <span className="badge-mono text-chime">{copy.mobileRoadmapBadge}</span>
          </div>
          <p className="text-[13px] leading-relaxed text-ink-secondary m-0">
            {copy.mobileRoadmapBody}
          </p>
          <ul className="m-0 list-none p-0 space-y-1 text-[12.5px] text-ink-secondary">
            {copy.mobileTargets.map((target) => (
              <li key={target} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-chime" aria-hidden="true" />
                <span>{target}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
