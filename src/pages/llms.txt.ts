import type { APIRoute } from "astro";
import releasesData from "../data/releases.json";
import { pickLatestTag } from "../lib/releases-client";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || "https://tuulik.jsonlee12138.com").replace(/\/$/, "");
  const latestVersion = pickLatestTag(releasesData, "v1.1.0");

  const body = `# Tuulik (风铃)

> Free, open-source (GPL-3.0) desktop email client for Gmail, Outlook, iCloud, QQ Mail, NetEase 163/126, and IMAP mailboxes. Latest release: ${latestVersion}.

Tuulik keeps all your mailboxes in one calm desktop app. Important messages like verification codes and key contacts ring immediately, work updates wait in a Digest, and promotions are filed away silently. Your mail and sign-in credentials stay encrypted on your computer.

## Platforms

- **Desktop (Available Now)**: macOS (Apple Silicon & Intel), Windows (x64 & ARM64), and Linux (x64 & ARM64).
- **Mobile (Planned)**: iOS and Android are planned for future release.

## Privacy & Security

- Connects directly to your email provider with no relay servers or telemetry.
- All mail and sign-in credentials stay on your computer, protected by your system keychain.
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
