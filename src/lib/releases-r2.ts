import bundledReleases from "../data/releases.json" with { type: "json" };
import type { ReleasesPayload } from "./releases-core";

export const SITE_RELEASES_OBJECT_KEY = "site/releases.json";

export interface R2ObjectLike {
  httpEtag?: string;
  etag?: string;
  text(): Promise<string>;
}

export interface R2BucketLike {
  get(key: string): Promise<R2ObjectLike | null>;
}

export interface ReadReleasesResult {
  payload: ReleasesPayload;
  source: "r2" | "fallback";
  etag: string | null;
}

const DEFAULT_FALLBACK_PAYLOAD = bundledReleases as unknown as ReleasesPayload;

function isValidReleasesPayload(value: unknown): value is ReleasesPayload {
  if (!value || typeof value !== "object") {
    return false;
  }
  const candidate = value as Partial<ReleasesPayload>;
  return Boolean(
    typeof candidate.repo === "string" &&
    Array.isArray(candidate.changelog) &&
    (candidate.stable !== null || candidate.beta !== null),
  );
}

export function normalizeEtag(raw: string | undefined | null): string | null {
  if (typeof raw !== "string") {
    return null;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }
  const withoutWeak = trimmed.startsWith("W/") ? trimmed.slice(2).trim() : trimmed;
  if (!withoutWeak) {
    return null;
  }
  if (withoutWeak.startsWith('"') && withoutWeak.endsWith('"') && withoutWeak.length >= 2) {
    return withoutWeak;
  }
  return `"${withoutWeak.replace(/^"+|"+$/g, "")}"`;
}

export function ifNoneMatchMatches(headerValue: string | null, etag: string | null): boolean {
  if (!headerValue || !etag) {
    return false;
  }
  const target = normalizeEtag(etag);
  if (!target) {
    return false;
  }
  const candidates = headerValue
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  for (const candidate of candidates) {
    if (candidate === "*") {
      return true;
    }
    if (normalizeEtag(candidate) === target) {
      return true;
    }
  }
  return false;
}

export async function getReleasesBucket(
  overrideBucket?: R2BucketLike | null,
): Promise<R2BucketLike | null> {
  if (overrideBucket !== undefined) {
    return overrideBucket;
  }
  try {
    const workersModule: string = "cloudflare:workers";
    const mod = (await import(/* @vite-ignore */ workersModule)) as {
      env?: { RELEASES_BUCKET?: unknown };
    };
    const candidate = mod.env?.RELEASES_BUCKET as Partial<R2BucketLike> | undefined;
    if (candidate && typeof candidate.get === "function") {
      return candidate as R2BucketLike;
    }
  } catch {
    // Expected outside Cloudflare Workers (e.g. local Node tests or dev server)
  }
  return null;
}

export async function readReleasesFromR2(
  options: {
    bucket?: R2BucketLike | null;
    fallback?: ReleasesPayload;
  } = {},
): Promise<ReadReleasesResult> {
  const fallback = options.fallback ?? DEFAULT_FALLBACK_PAYLOAD;
  const bucket = await getReleasesBucket(options.bucket);
  if (!bucket) {
    return { payload: fallback, source: "fallback", etag: null };
  }

  try {
    const object = await bucket.get(SITE_RELEASES_OBJECT_KEY);
    if (!object) {
      return { payload: fallback, source: "fallback", etag: null };
    }
    const raw = await object.text();
    const parsed: unknown = JSON.parse(raw);
    if (!isValidReleasesPayload(parsed)) {
      return { payload: fallback, source: "fallback", etag: null };
    }
    return {
      payload: parsed,
      source: "r2",
      etag: normalizeEtag(object.httpEtag ?? object.etag),
    };
  } catch {
    return { payload: fallback, source: "fallback", etag: null };
  }
}

export async function loadServerReleases(
  overrideBucket?: R2BucketLike | null,
): Promise<ReleasesPayload> {
  const result = await readReleasesFromR2({ bucket: overrideBucket });
  return result.payload;
}
