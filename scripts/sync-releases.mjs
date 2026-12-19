import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEFAULT_REPO,
  DEFAULT_SITE_ORIGIN,
  fetchGitHubReleasesPayload,
} from "../src/lib/releases-core.ts";

const OUT_PATH = path.resolve(process.cwd(), "src/data/releases.json");

function readFallbackStars(outPath = OUT_PATH) {
  if (!fs.existsSync(outPath)) return 0;
  try {
    const existing = JSON.parse(fs.readFileSync(outPath, "utf8"));
    return typeof existing?.stars === "number" ? existing.stars : 0;
  } catch {
    return 0;
  }
}

export function isStrictMode(argv = process.argv.slice(2), env = process.env) {
  return (
    env.SYNC_RELEASES_STRICT === "1" ||
    env.SYNC_RELEASES_STRICT === "true" ||
    argv.includes("--strict")
  );
}

export async function syncReleases(options = {}) {
  const outPath = options.outPath ?? OUT_PATH;
  const strict = options.strict ?? isStrictMode();
  const token = options.token ?? process.env.GITHUB_TOKEN;
  const fetchImpl = options.fetchImpl;

  try {
    const payload = await fetchGitHubReleasesPayload({
      repo: DEFAULT_REPO,
      siteOrigin: DEFAULT_SITE_ORIGIN,
      token,
      fallbackStars: readFallbackStars(outPath),
      userAgent: "tuulik-site-sync/1.0",
      fetchImpl,
    });

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
    console.log(
      `[sync-releases] Updated ${outPath} (stable: ${payload.stable?.tag ?? "none"}, beta: ${payload.beta?.tag ?? "none"}, changelog entries: ${payload.changelog.length})`,
    );
    return payload;
  } catch (error) {
    if (!strict && fs.existsSync(outPath)) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(
        `[sync-releases] Network sync skipped (${message}); preserving existing ${outPath}`,
      );
      return null;
    }
    throw error;
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  syncReleases().catch((err) => {
    console.error("[sync-releases] Fatal error:", err);
    process.exit(1);
  });
}
