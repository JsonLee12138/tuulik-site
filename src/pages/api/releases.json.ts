import type { APIRoute } from "astro";
import { ifNoneMatchMatches, readReleasesFromR2, type R2BucketLike } from "../../lib/releases-r2";

export const prerender = false;

const CACHE_CONTROL = "public, max-age=0, must-revalidate";

export async function handleReleasesRequest(
  request: Request,
  options: { bucket?: R2BucketLike | null } = {},
): Promise<Response> {
  const result = await readReleasesFromR2({ bucket: options.bucket });
  const headers: Record<string, string> = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": CACHE_CONTROL,
    "X-Releases-Source": result.source,
  };

  if (result.source === "r2" && result.etag) {
    headers.ETag = result.etag;
    if (ifNoneMatchMatches(request.headers.get("If-None-Match"), result.etag)) {
      return new Response(null, { status: 304, headers });
    }
  }

  return new Response(JSON.stringify(result.payload), {
    status: 200,
    headers,
  });
}

export const GET: APIRoute = async ({ request }) => {
  return handleReleasesRequest(request);
};
