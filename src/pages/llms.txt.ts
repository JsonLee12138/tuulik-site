import type { APIRoute } from "astro";
import releasesData from "../data/releases.json";
import { pickLatestTag } from "../lib/releases-client";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || "https://tuulik.jsonlee12138.com").replace(/\/$/, "");
  const latestVersion = pickLatestTag(releasesData, "v1.4.0");

  const body = `# Tuulik (风铃)

> Free, open-source (GPL-3.0) desktop email client powered by private AI — for Gmail, Outlook, iCloud, Fastmail, Yahoo, Naver, QQ Mail, NetEase 163/126, and any IMAP mailbox. Latest release: ${latestVersion}.

Tuulik brings all your mailboxes into one calm desktop app. Important messages like verification codes and key contacts ring immediately, work updates wait in a Digest, and newsletters or promos are filed away silently. Built-in AI summarizes threads, translates foreign-language mail, drafts replies, and asks for your explicit approval before archiving or deleting anything.

## Pricing & AI Model

- **Desktop App**: 100% free and open source under GPL-3.0.
- **Local AI & BYOK**: Free forever — run built-in local models (Qwen via llama-server + local Laya classifier) or connect your own API key.
- **Managed AI Service (Planned)**: Optional paid cloud AI for users who prefer zero configuration.

## Platforms

- **Desktop (Available Now)**: macOS (Apple Silicon & Intel), Windows (x64 & ARM64), and Linux (x64 & ARM64).
- **Mobile (Planned)**: iOS and Android are planned. Meanwhile, IMAP changes made on desktop keep mobile apps like Gmail and Apple Mail clean.

## Key Capabilities

- Smart 3-tier notifications (Instant, Digest, Silent) that learn locally from one click.
- Cross-language email summaries, background AI translation, and context-aware reply drafts.
- Human-in-the-loop approval cards before bulk cleanup, archive, or delete operations.
- Built-in local MCP stdio server for connecting AI coding/agent tools safely with user approval gates.

## Privacy & Security

- Connects directly to your email provider with no mail relay servers or behavioral analytics.
- Mail and credentials stay encrypted on your computer, protected by your OS keychain (AES-256-GCM).
- Optional, PII-scrubbed crash and error diagnostics (Sentry) use allowlisted event codes only, never contain email content or tokens, and can be turned off anytime in Settings → Privacy.
- Google API Services User Data Policy (Limited Use) compliant.

## Canonical Links

- Home (English): ${origin}/
- Home (简体中文): ${origin}/zh/
- Home (日本語): ${origin}/ja/
- Home (한국어): ${origin}/ko/
- Download: ${origin}/download/
- Changelog: ${origin}/changelog/
- Privacy Policy: ${origin}/privacy/
- Terms of Service: ${origin}/terms/
- GitHub Repository: https://github.com/JsonLee12138/Tuulik
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
