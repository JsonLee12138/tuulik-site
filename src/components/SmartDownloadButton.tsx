import { useEffect, useState } from "react";
import { Check, Copy, Download, Terminal, X } from "lucide-react";
import type { SiteCopy } from "../i18n";
import {
  detectPlatformAsync,
  detectPlatformSync,
  pickRecommendedArtifact,
  type DetectedArch,
  type DetectedOs,
} from "../lib/platform-detect";
import { formatBytes, refreshLatestReleases, type ReleasesPayload } from "../lib/releases-client";

interface SmartDownloadButtonProps {
  copy: SiteCopy["smartDownload"];
  initialData: ReleasesPayload;
  downloadHref: string;
  size?: "lg" | "md";
  showMacosNotice?: boolean;
  align?: "left" | "center" | "right";
}

export default function SmartDownloadButton({
  copy,
  initialData,
  downloadHref,
  size = "lg",
  showMacosNotice = false,
  align = "left",
}: SmartDownloadButtonProps) {
  const [data, setData] = useState<ReleasesPayload>(initialData);
  const [detected, setDetected] = useState<{ os: DetectedOs; arch: DetectedArch } | null>(null);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const sync = detectPlatformSync();
    setDetected({ os: sync.os, arch: sync.arch });

    detectPlatformAsync().then((asyncResult) => {
      if (!cancelled) {
        setDetected({ os: asyncResult.os, arch: asyncResult.arch });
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

  const release = data.stable ?? data.beta;
  const os = detected?.os;
  const arch = detected?.arch;
  const artifact =
    release && os && arch ? pickRecommendedArtifact(release.downloads[os] ?? [], os, arch) : null;

  const href =
    os === "linux"
      ? `${downloadHref}#linux`
      : artifact?.url || (os ? `${downloadHref}#${os}` : downloadHref);

  const label = os ? copy.forOsLabel[os] : copy.defaultLabel;
  const archLabel = os && arch ? copy.archLabels[os][arch] : null;
  const metaParts = [
    archLabel,
    release?.tag,
    os !== "linux" && artifact ? formatBytes(artifact.size) : null,
  ].filter(Boolean);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copy.macosNotice.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const alignClass =
    align === "center"
      ? "items-center"
      : align === "right"
        ? "items-start lg:items-end"
        : "items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      <a
        href={href}
        onClick={() => {
          if (showMacosNotice && os === "macos") {
            setNoticeOpen(true);
          }
        }}
        className={`btn-primary no-underline inline-flex items-center gap-3 ${
          size === "lg" ? "h-auto min-h-[50px] px-6 py-2.5" : "h-auto min-h-[44px] px-5 py-2"
        }`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="flex flex-col items-start text-left leading-tight">
          <span className="text-[15px] font-medium">{label}</span>
          {metaParts.length > 0 && (
            <span className="text-[12px] opacity-80 font-normal mt-0.5 tabular">
              {metaParts.join(" · ")}
            </span>
          )}
        </span>
      </a>

      {showMacosNotice && noticeOpen && os === "macos" && (
        <div
          role="status"
          className="w-full max-w-[440px] rounded-2xl border border-strong bg-elevated p-4 text-left shadow-[var(--shadow-card)] space-y-2.5"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="text-[13.5px] font-semibold text-ink">{copy.macosNotice.title}</div>
            <button
              type="button"
              onClick={() => setNoticeOpen(false)}
              aria-label={copy.macosNotice.dismissLabel}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-ink-muted hover:text-ink hover:bg-surface cursor-pointer shrink-0"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="text-[12.5px] leading-[1.55] text-ink-secondary">{copy.macosNotice.body}</p>
          <div className="flex items-center gap-2 rounded-xl border border-hairline bg-surface px-3 py-2 min-w-0">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
            <code className="flex-1 font-mono text-[11.5px] text-ink overflow-x-auto whitespace-nowrap tuulik-scroll select-all">
              {copy.macosNotice.command}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-full border border-hairline bg-elevated px-2.5 py-1 text-[11px] font-medium text-ink hover:border-strong cursor-pointer shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-safe" aria-hidden="true" />
                  <span>{copy.macosNotice.copiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>{copy.macosNotice.copyLabel}</span>
                </>
              )}
            </button>
          </div>
          <div className="text-[12px]">
            <a
              href={`${downloadHref}#macos`}
              className="text-ink font-medium underline underline-offset-4 hover:opacity-75"
            >
              {copy.macosNotice.guideLabel} →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
