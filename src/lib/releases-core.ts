export const DEFAULT_REPO = "JsonLee12138/Tuulik";
export const DEFAULT_SITE_ORIGIN = "https://tuulik.jsonlee12138.com";

export interface ReleaseAssetDownload {
  arch: "aarch64" | "x86_64" | "universal";
  format: string;
  label: string;
  filename: string;
  url: string;
  sha256Url: string | null;
  size: number;
}

export interface ClassifiedAsset extends ReleaseAssetDownload {
  os: "macos" | "linux" | "windows";
}

export interface NormalizedRelease {
  tag: string;
  name: string;
  publishedAt: string;
  prerelease: boolean;
  htmlUrl: string;
  sha256sumsUrl: string | null;
  downloads: {
    macos: ReleaseAssetDownload[];
    linux: ReleaseAssetDownload[];
    windows: ReleaseAssetDownload[];
  };
}

export interface ChangelogEntry {
  version: string;
  tag: string;
  date: string;
  prerelease: boolean;
  releaseUrl: string;
  sections: {
    features: string[];
    fixes: string[];
    improvements: string[];
  };
}

export interface ReleasesPayload {
  generatedAt: string;
  repo: string;
  siteOrigin: string;
  stars: number;
  stable: NormalizedRelease | null;
  beta: NormalizedRelease | null;
  changelog: ChangelogEntry[];
}

export interface GitHubAssetRaw {
  name: string;
  browser_download_url: string;
  size: number;
}

export interface GitHubReleaseRaw {
  tag_name: string;
  name: string | null;
  body?: string | null;
  published_at: string;
  prerelease: boolean;
  draft: boolean;
  html_url: string;
  assets: GitHubAssetRaw[];
}

export interface FetchGitHubReleasesOptions {
  repo?: string;
  siteOrigin?: string;
  token?: string;
  fallbackStars?: number;
  timeoutMs?: number;
  userAgent?: string;
  fetchImpl?: typeof fetch;
}

interface AssetRule {
  match: (name: string) => boolean;
  os: "macos" | "linux" | "windows";
  format: string;
  label: string;
}

const ASSET_RULES: AssetRule[] = [
  {
    match: (name) => name.includes("-macos.dmg") || name.endsWith(".dmg"),
    os: "macos",
    format: ".dmg",
    label: "Disk Image (.dmg)",
  },
  {
    match: (name) => name.includes("-macos.zip"),
    os: "macos",
    format: ".zip",
    label: "App Archive (.zip)",
  },
  {
    match: (name) => name.endsWith(".AppImage"),
    os: "linux",
    format: "AppImage",
    label: "AppImage",
  },
  {
    match: (name) => name.endsWith(".deb"),
    os: "linux",
    format: ".deb",
    label: "Debian / Ubuntu (.deb)",
  },
  {
    match: (name) => name.endsWith(".rpm"),
    os: "linux",
    format: ".rpm",
    label: "Fedora / RHEL (.rpm)",
  },
  {
    match: (name) => name.includes("-linux.tar.gz"),
    os: "linux",
    format: ".tar.gz",
    label: "Portable Tarball (.tar.gz)",
  },
  {
    match: (name) => name.includes("-windows-setup.exe"),
    os: "windows",
    format: "-setup.exe",
    label: "Installer Wizard (.exe)",
  },
  {
    match: (name) => name.endsWith(".msi"),
    os: "windows",
    format: ".msi",
    label: "MSI Package (.msi)",
  },
  {
    match: (name) => name.includes("-windows.zip"),
    os: "windows",
    format: ".zip",
    label: "Portable ZIP (.zip)",
  },
];

function isIgnoredAssetName(name: string): boolean {
  return (
    name.endsWith(".sha256") ||
    name === "SHA256SUMS" ||
    name.endsWith(".zsync") ||
    name.endsWith(".sig") ||
    name === "manifest.json" ||
    name.endsWith(".wixpdb")
  );
}

export function classifyAsset(asset: GitHubAssetRaw): ClassifiedAsset | null {
  const name = asset.name || "";
  if (isIgnoredAssetName(name)) {
    return null;
  }

  const arch: "aarch64" | "x86_64" | "universal" =
    name.includes("aarch64") || name.includes("arm64")
      ? "aarch64"
      : name.includes("x86_64")
        ? "x86_64"
        : "universal";

  const matched = ASSET_RULES.find((rule) => rule.match(name));
  if (!matched) {
    return null;
  }

  return {
    os: matched.os,
    arch,
    format: matched.format,
    label: matched.label,
    filename: name,
    url: asset.browser_download_url,
    sha256Url: null,
    size: asset.size,
  };
}

export function normalizeRawRelease(raw: GitHubReleaseRaw | undefined): NormalizedRelease | null {
  if (!raw) return null;
  const assets = Array.isArray(raw.assets) ? raw.assets : [];
  const assetByName = new Map(assets.map((a) => [a.name, a]));
  const downloads: NormalizedRelease["downloads"] = { macos: [], linux: [], windows: [] };

  for (const asset of assets) {
    const classified = classifyAsset(asset);
    if (!classified) continue;
    const shaAsset = assetByName.get(`${asset.name}.sha256`);
    const { os, ...rest } = classified;
    downloads[os].push({
      ...rest,
      sha256Url: shaAsset ? shaAsset.browser_download_url : null,
    });
  }

  return {
    tag: raw.tag_name,
    name: raw.name || raw.tag_name,
    publishedAt: raw.published_at,
    prerelease: Boolean(raw.prerelease),
    htmlUrl: raw.html_url,
    sha256sumsUrl: assetByName.get("SHA256SUMS")?.browser_download_url ?? null,
    downloads,
  };
}

export function parseChangelogMarkdown(
  markdown: string,
  repo = DEFAULT_REPO,
  releaseMap?: Map<string, GitHubReleaseRaw>,
): ChangelogEntry[] {
  if (!markdown) return [];
  const lines = markdown.split(/\r?\n/);
  const entries: ChangelogEntry[] = [];
  let current: ChangelogEntry | null = null;
  let currentSection: "features" | "fixes" | "improvements" | null = null;

  for (const line of lines) {
    const versionMatch = line.match(/^##\s+\[([^\]]+)\]\s*-\s*(\S+)/);
    if (versionMatch) {
      if (current) entries.push(current);
      const version = versionMatch[1].trim();
      const date = versionMatch[2].trim();
      const tag = version.startsWith("v") ? version : `v${version}`;
      const matchedRelease = releaseMap?.get(tag) || releaseMap?.get(version);
      current = {
        version,
        tag,
        date,
        prerelease:
          version.includes("-beta") || version.includes("-alpha") || version.includes("-rc"),
        releaseUrl: matchedRelease?.html_url || `https://github.com/${repo}/releases/tag/${tag}`,
        sections: {
          features: [],
          fixes: [],
          improvements: [],
        },
      };
      currentSection = null;
      continue;
    }

    if (!current) continue;

    const sectionMatch = line.match(/^###\s+(.+)$/);
    if (sectionMatch) {
      const heading = sectionMatch[1].trim().toLowerCase();
      if (heading.includes("feature")) currentSection = "features";
      else if (heading.includes("fix")) currentSection = "fixes";
      else currentSection = "improvements";
      continue;
    }

    const bulletMatch = line.match(/^\s*[-*]\s+(.+)$/);
    if (bulletMatch && currentSection) {
      current.sections[currentSection].push(bulletMatch[1].trim());
    }
  }

  if (current) entries.push(current);
  return entries;
}

export function buildChangelogFromReleases(
  releases: GitHubReleaseRaw[],
  repo = DEFAULT_REPO,
): ChangelogEntry[] {
  return releases
    .filter((rel) => !rel.draft && Boolean(rel.tag_name))
    .map((rel) => {
      const tag = rel.tag_name;
      const version = tag.replace(/^v/, "");
      const date = (rel.published_at || "").slice(0, 10) || "2026-12-09";
      const features: string[] = [];
      const fixes: string[] = [];
      const improvements: string[] = [];

      const lines = (rel.body || "").split(/\r?\n/);
      let section: "features" | "fixes" | "improvements" = "improvements";
      for (const line of lines) {
        const headingMatch = line.match(/^#{2,4}\s+(.+)$/);
        if (headingMatch) {
          const h = headingMatch[1].toLowerCase();
          if (h.includes("feat") || h.includes("add") || h.includes("new")) {
            section = "features";
          } else if (h.includes("fix") || h.includes("bug")) {
            section = "fixes";
          } else {
            section = "improvements";
          }
          continue;
        }
        const bulletMatch = line.match(/^\s*[-*]\s+(.+)$/);
        if (bulletMatch) {
          const text = bulletMatch[1].trim();
          if (!text || text.toLowerCase().includes("sha256")) continue;
          if (section === "features") features.push(text);
          else if (section === "fixes") fixes.push(text);
          else improvements.push(text);
        }
      }

      if (features.length === 0 && fixes.length === 0 && improvements.length === 0) {
        improvements.push(rel.name ? `${rel.name} desktop builds published.` : `Release ${tag}`);
      }

      return {
        version,
        tag,
        date,
        prerelease: Boolean(rel.prerelease),
        releaseUrl: rel.html_url || `https://github.com/${repo}/releases/tag/${tag}`,
        sections: { features, fixes, improvements },
      };
    });
}

async function fetchWithTimeout(
  fetchImpl: typeof fetch,
  url: string,
  headers: Record<string, string>,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, { headers, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function parseSemverParts(tag: string): {
  major: number;
  minor: number;
  patch: number;
  prerelease: string | null;
} | null {
  const match = tag.trim().match(/^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/);
  if (!match) return null;
  return {
    major: Number.parseInt(match[1], 10),
    minor: Number.parseInt(match[2], 10),
    patch: Number.parseInt(match[3], 10),
    prerelease: match[4] ?? null,
  };
}

function compareSemverTags(aTag: string, bTag: string): number | null {
  const a = parseSemverParts(aTag);
  const b = parseSemverParts(bTag);
  if (!a || !b) return null;
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  if (a.patch !== b.patch) return a.patch - b.patch;
  if (a.prerelease === b.prerelease) return 0;
  if (a.prerelease === null) return 1;
  if (b.prerelease === null) return -1;
  return a.prerelease.localeCompare(b.prerelease, undefined, { numeric: true });
}

/**
 * Returns true only when `beta` is strictly newer than `stable` (or `stable` is absent).
 * Prevents showing stale prerelease toggles once a newer stable build has shipped.
 */
export function isBetaNewerThanStable(
  stable: Pick<NormalizedRelease, "tag" | "publishedAt"> | null | undefined,
  beta: Pick<NormalizedRelease, "tag" | "publishedAt"> | null | undefined,
): boolean {
  if (!beta) return false;
  if (!stable) return true;
  const cmp = compareSemverTags(beta.tag, stable.tag);
  if (cmp !== null) return cmp > 0;
  const stableTs = Date.parse(stable.publishedAt || "");
  const betaTs = Date.parse(beta.publishedAt || "");
  if (Number.isFinite(stableTs) && Number.isFinite(betaTs)) {
    return betaTs > stableTs;
  }
  return false;
}

export type ChangelogFilter = "stable" | "all" | "beta";

/**
 * Filters changelog entries strictly by release channel.
 * Falls back to all entries for "stable" only when no stable entries exist.
 */
export function filterChangelogEntries(
  entries: readonly ChangelogEntry[],
  filter: ChangelogFilter,
): ChangelogEntry[] {
  if (filter === "all") return [...entries];
  if (filter === "beta") return entries.filter((entry) => entry.prerelease);
  const stable = entries.filter((entry) => !entry.prerelease);
  return stable.length > 0 ? stable : [...entries];
}

/**
 * Filters out pure CI/maintenance prereleases without user-facing features by default.
 */
export function isUserFacingChangelogEntry(entry: ChangelogEntry): boolean {
  if (!entry.prerelease) return true;
  return entry.sections.features.length > 0;
}

export async function fetchGitHubReleasesPayload(
  options: FetchGitHubReleasesOptions = {},
): Promise<ReleasesPayload> {
  const repo = options.repo ?? DEFAULT_REPO;
  const siteOrigin = options.siteOrigin ?? DEFAULT_SITE_ORIGIN;
  const fallbackStars = options.fallbackStars ?? 0;
  const timeoutMs = options.timeoutMs ?? 8000;
  const userAgent = options.userAgent ?? "tuulik-site/1.0";
  const fetchImpl = options.fetchImpl ?? fetch;

  const ghHeaders: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": userAgent,
  };
  const trimmedToken = options.token?.trim();
  if (trimmedToken) {
    ghHeaders.Authorization = `Bearer ${trimmedToken}`;
  }

  const [repoRes, releasesRes, changelogRes] = await Promise.all([
    fetchWithTimeout(fetchImpl, `https://api.github.com/repos/${repo}`, ghHeaders, timeoutMs),
    fetchWithTimeout(
      fetchImpl,
      `https://api.github.com/repos/${repo}/releases?per_page=15`,
      ghHeaders,
      timeoutMs,
    ),
    fetchWithTimeout(
      fetchImpl,
      `https://raw.githubusercontent.com/${repo}/main/CHANGELOG.md`,
      { "User-Agent": userAgent },
      timeoutMs,
    ),
  ]);

  if (!releasesRes.ok) {
    throw new Error(`GitHub releases API returned ${releasesRes.status}`);
  }

  const repoData = repoRes.ok
    ? ((await repoRes.json()) as { stargazers_count?: unknown } | null)
    : null;
  const releasesJson = await releasesRes.json();
  if (!Array.isArray(releasesJson)) {
    throw new Error("GitHub releases API returned unexpected payload");
  }
  const releases = releasesJson as GitHubReleaseRaw[];
  const changelogText = changelogRes.ok ? await changelogRes.text() : "";

  const releaseMap = new Map<string, GitHubReleaseRaw>();
  for (const rel of releases) {
    if (rel?.tag_name) {
      releaseMap.set(rel.tag_name, rel);
    }
  }

  const stableRaw = releases.find((r) => !r.draft && !r.prerelease) ?? null;
  const betaRaw = releases.find((r) => !r.draft && r.prerelease) ?? null;

  const parsedChangelog = parseChangelogMarkdown(changelogText, repo, releaseMap);
  const changelog =
    parsedChangelog.length > 0 ? parsedChangelog : buildChangelogFromReleases(releases, repo);

  return {
    generatedAt: new Date().toISOString(),
    repo,
    siteOrigin,
    stars:
      typeof repoData?.stargazers_count === "number" ? repoData.stargazers_count : fallbackStars,
    stable: normalizeRawRelease(stableRaw ?? undefined),
    beta: normalizeRawRelease(betaRaw ?? undefined),
    changelog,
  };
}
