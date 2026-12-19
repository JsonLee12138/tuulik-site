import type { APIRoute } from "astro";
import bundledReleases from "../../data/releases.json" with { type: "json" };
import {
  DEFAULT_REPO,
  DEFAULT_SITE_ORIGIN,
  fetchGitHubReleasesPayload,
  type ReleasesPayload,
} from "../../lib/releases-core";

export const prerender = false;

const LIVE_CACHE_CONTROL = "public, max-age=60, s-maxage=240, stale-while-revalidate=60";
const FIRST_BACKOFF_SECONDS = 300;
const SECOND_BACKOFF_SECONDS = 3600;
const BACKOFF_STATE_TTL_SECONDS = 7200;
const BACKOFF_STATE_PATH = "/__internal/releases-backoff";

interface EdgeCache {
  match(request: Request | string): Promise<Response | undefined>;
  put(request: Request | string, response: Response): Promise<void>;
  delete?(request: Request | string): Promise<boolean>;
}

const fallbackPayload = bundledReleases as unknown as ReleasesPayload;
let inMemoryFailures = 0;

function getEdgeCache(): EdgeCache | null {
  if (typeof caches !== "undefined" && "default" in caches) {
    const candidate = (caches as unknown as { default?: EdgeCache }).default;
    if (candidate && typeof candidate.match === "function" && typeof candidate.put === "function") {
      return candidate;
    }
  }
  return null;
}

async function readBackoffFailures(cache: EdgeCache | null, backoffKey: Request): Promise<number> {
  if (!cache) {
    return inMemoryFailures;
  }
  try {
    const cached = await cache.match(backoffKey);
    if (!cached) {
      return 0;
    }
    const parsed = (await cached.json()) as { failures?: unknown } | null;
    if (
      typeof parsed?.failures === "number" &&
      Number.isInteger(parsed.failures) &&
      parsed.failures >= 0
    ) {
      return parsed.failures;
    }
    return 0;
  } catch {
    return inMemoryFailures;
  }
}

async function writeBackoffFailures(
  cache: EdgeCache | null,
  backoffKey: Request,
  failures: number,
): Promise<void> {
  inMemoryFailures = failures;
  if (!cache) return;
  try {
    await cache.put(
      backoffKey,
      new Response(JSON.stringify({ failures }), {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": `public, max-age=${BACKOFF_STATE_TTL_SECONDS}, s-maxage=${BACKOFF_STATE_TTL_SECONDS}`,
        },
      }),
    );
  } catch {
    // Non-fatal
  }
}

async function resetBackoffFailures(cache: EdgeCache | null, backoffKey: Request): Promise<void> {
  inMemoryFailures = 0;
  if (!cache) return;
  try {
    if (typeof cache.delete === "function") {
      await cache.delete(backoffKey);
    } else {
      await cache.put(
        backoffKey,
        new Response(JSON.stringify({ failures: 0 }), {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": `public, max-age=${BACKOFF_STATE_TTL_SECONDS}, s-maxage=${BACKOFF_STATE_TTL_SECONDS}`,
          },
        }),
      );
    }
  } catch {
    // Non-fatal
  }
}

async function getGitHubToken(): Promise<string | undefined> {
  try {
    const workersModule: string = "cloudflare:workers";
    const mod = (await import(/* @vite-ignore */ workersModule)) as {
      env?: Record<string, unknown>;
    };
    const env = mod.env;
    if (typeof env?.GITHUB_TOKEN === "string" && env.GITHUB_TOKEN.trim().length > 0) {
      return env.GITHUB_TOKEN.trim();
    }
  } catch {
    // Expected outside Cloudflare Workers
  }

  const nodeProcess = (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process;
  const envToken = nodeProcess?.env?.GITHUB_TOKEN;
  if (typeof envToken === "string") {
    const token = envToken.trim();
    return token.length > 0 ? token : undefined;
  }

  return undefined;
}

function jsonResponse(
  payload: ReleasesPayload,
  source: "live" | "fallback",
  cacheControl: string,
  backoffSeconds?: number,
): Response {
  const headers: Record<string, string> = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": cacheControl,
    "X-Releases-Source": source,
  };
  if (backoffSeconds !== undefined) {
    headers["X-Releases-Backoff"] = String(backoffSeconds);
  }
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers,
  });
}

export const GET: APIRoute = async ({ request }) => {
  const cache = getEdgeCache();
  const cacheKey = new Request(new URL("/api/releases.json", request.url).toString(), {
    method: "GET",
  });
  const backoffKey = new Request(new URL(BACKOFF_STATE_PATH, request.url).toString(), {
    method: "GET",
  });

  if (cache) {
    try {
      const cached = await cache.match(cacheKey);
      if (cached) {
        return cached;
      }
    } catch {
      // Proceed to origin fetch if cache read fails
    }
  }

  try {
    const token = await getGitHubToken();
    const payload = await fetchGitHubReleasesPayload({
      repo: fallbackPayload.repo || DEFAULT_REPO,
      siteOrigin: fallbackPayload.siteOrigin || DEFAULT_SITE_ORIGIN,
      token,
      fallbackStars: fallbackPayload.stars,
      userAgent: "tuulik-site-worker/1.0",
    });

    await resetBackoffFailures(cache, backoffKey);
    const response = jsonResponse(payload, "live", LIVE_CACHE_CONTROL);

    if (cache) {
      try {
        await cache.put(cacheKey, response.clone());
      } catch {
        // Non-fatal
      }
    }

    return response;
  } catch {
    const prevFailures = await readBackoffFailures(cache, backoffKey);
    const nextFailures = prevFailures >= 1 ? 2 : 1;
    const backoffSeconds = nextFailures >= 2 ? SECOND_BACKOFF_SECONDS : FIRST_BACKOFF_SECONDS;
    await writeBackoffFailures(cache, backoffKey, nextFailures);

    const fallbackCacheControl = `public, max-age=60, s-maxage=${backoffSeconds}`;
    const response = jsonResponse(
      fallbackPayload,
      "fallback",
      fallbackCacheControl,
      backoffSeconds,
    );

    if (cache) {
      try {
        await cache.put(cacheKey, response.clone());
      } catch {
        // Non-fatal
      }
    }

    return response;
  }
};
