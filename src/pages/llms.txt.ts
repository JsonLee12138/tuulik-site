import type { APIRoute } from "astro";
import releasesData from "../data/releases.json";
import { pickLatestTag } from "../lib/releases-client";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || "https://tuulik.jsonlee12138.com").replace(/\/$/, "");
  const latestVersion = pickLatestTag(releasesData, "v0.1.0-beta.4");

  const body = `# Tuulik (风铃)

> Open-source (GPL-3.0-only), local-first, privacy-focused intelligent email client and headless Rust background daemon. Latest release: ${latestVersion}.

Tuulik pairs a pure-Rust IMAP/SMTP background daemon (\`tuulik-daemon\`) with a lightweight Tauri v2 desktop interface so closing the window unloads the WebView completely while sync, local rule distillation, and encrypted credential storage keep running quietly.

## Platforms

- **Desktop (Available Now)**: macOS (Apple Silicon \`aarch64\` & Intel \`x86_64\`), Windows (\`x64\` & \`ARM64\`), and Linux (\`x86_64\` & \`aarch64\`).
- **Mobile (Planned)**: iOS and Android powered by the same 100% cross-platform Rust core crates (\`tuulik-core\`, \`tuulik-mail\`, \`tuulik-ai\`) via Flutter FFI.

## Privacy & Security

- Zero Tuulik cloud relay or telemetry.
- Local SQLite + FTS5 mailbox storage and OS Keychain single-root AES-256-GCM encrypted token vault.
- Google API Services User Data Policy (Limited Use) compliant.

## Canonical Links

- Home (English): ${origin}/
- Download: ${origin}/download/
- Changelog: ${origin}/changelog/
- Privacy Policy: ${origin}/privacy/
- Terms of Service: ${origin}/terms/
- Chinese (简体中文): ${origin}/zh/
- GitHub Repository: https://github.com/JsonLee12138/Tuulik
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
