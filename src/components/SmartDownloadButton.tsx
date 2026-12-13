import { useEffect, useState } from "react";
import { Download } from "lucide-react";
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
}

export default function SmartDownloadButton({
  copy,
  initialData,
  downloadHref,
  size = "lg",
}: SmartDownloadButtonProps) {
  const [data, setData] = useState<ReleasesPayload>(initialData);
  const [detected, setDetected] = useState<{ os: DetectedOs; arch: DetectedArch } | null>(null);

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

  return (
    <a
      href={href}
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
  );
}
