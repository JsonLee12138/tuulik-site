import type {
  ChangelogEntry,
  NormalizedRelease,
  ReleaseAssetDownload,
  ReleasesPayload,
} from "./releases-core";

export type { ChangelogEntry, NormalizedRelease, ReleaseAssetDownload, ReleasesPayload };

const API_ENDPOINT = "/api/releases.json";

let inFlightRequest: Promise<ReleasesPayload | null> | null = null;
let resolvedPayload: ReleasesPayload | null = null;

export function resetReleasesClientCache(): void {
  inFlightRequest = null;
  resolvedPayload = null;
}

async function fetchReleasesPayload(options?: {
  force?: boolean;
}): Promise<ReleasesPayload | null> {
  if (typeof window === "undefined") return null;

  if (!options?.force && resolvedPayload) {
    return resolvedPayload;
  }

  if (inFlightRequest) {
    return inFlightRequest;
  }

  inFlightRequest = (async () => {
    try {
      const res = await fetch(API_ENDPOINT, {
        cache: "no-cache",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return null;

      const data = (await res.json()) as ReleasesPayload | null;
      if (!data || typeof data !== "object") return null;

      resolvedPayload = data;
      return data;
    } catch {
      return null;
    } finally {
      inFlightRequest = null;
    }
  })();

  return inFlightRequest;
}

export function pickLatestTag(
  payload:
    | {
        stable?: { tag?: string } | null;
        beta?: { tag?: string } | null;
      }
    | null
    | undefined,
  fallback = "v0.1.0-beta.4",
): string {
  return payload?.stable?.tag || payload?.beta?.tag || fallback;
}

export async function refreshLatestReleases(fallback: ReleasesPayload): Promise<ReleasesPayload> {
  const live = await fetchReleasesPayload();
  if (!live) return fallback;

  return {
    ...fallback,
    ...live,
    stars:
      typeof live.stars === "number" && Number.isFinite(live.stars) ? live.stars : fallback.stars,
    stable: live.stable ?? fallback.stable,
    beta: live.beta ?? fallback.beta,
    changelog:
      Array.isArray(live.changelog) && live.changelog.length > 0
        ? live.changelog
        : fallback.changelog,
  };
}

export async function refreshHeaderMeta(fallback: {
  tag: string;
  stars: number;
}): Promise<{ tag: string; stars: number }> {
  const live = await fetchReleasesPayload();
  if (!live) return fallback;

  return {
    tag: pickLatestTag(live, fallback.tag),
    stars:
      typeof live.stars === "number" && Number.isFinite(live.stars) ? live.stars : fallback.stars,
  };
}

export async function refreshLatestTag(
  _repo = "JsonLee12138/Tuulik",
  fallbackTag = "",
): Promise<string> {
  const live = await fetchReleasesPayload();
  return pickLatestTag(live, fallbackTag);
}

export async function refreshLatestChangelog(
  fallback: ChangelogEntry[],
  _repo = "JsonLee12138/Tuulik",
): Promise<{ entries: ChangelogEntry[]; live: boolean }> {
  const live = await fetchReleasesPayload();
  if (!live || !Array.isArray(live.changelog) || live.changelog.length === 0) {
    return { entries: fallback, live: false };
  }
  return { entries: live.changelog, live: true };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}
