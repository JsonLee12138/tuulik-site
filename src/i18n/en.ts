import type { SiteCopy } from "./types";

export const en: SiteCopy = {
  locale: "en",
  localeLabel: "English",
  localeShortLabel: "EN",
  htmlLang: "en",
  meta: {
    homeTitle: "Tuulik — Quiet email, powered by private AI",
    homeDescription:
      "Free, open-source desktop email client with private AI for Gmail, Outlook, iCloud, Fastmail, Yahoo, and IMAP mailboxes. Smart triage, summaries, cross-language translation, and reply drafts — while your mail stays on your computer.",
    downloadTitle: "Download Tuulik — Desktop Builds for macOS, Windows & Linux",
    downloadDescription:
      "Download Tuulik desktop installers for macOS (Apple Silicon & Intel), Windows, and Linux with SHA-256 checksums. Mobile apps for iOS & Android are planned.",
    changelogTitle: "Changelog — Tuulik Release Notes",
    changelogDescription: "Release history and desktop updates for Tuulik, synced from GitHub.",
    privacyTitle: "Privacy Policy — Tuulik",
    privacyDescription:
      "Tuulik Privacy Policy and Google API Services User Data Policy (Limited Use) disclosure. Local-first storage, OS Keychain encryption, zero mail relay, and toggleable crash diagnostics.",
    termsTitle: "Terms of Service — Tuulik",
    termsDescription:
      "Terms of Service, GPL-3.0-only open-source license, Paddle Merchant of Record billing terms, and Fair Use Policy for Tuulik.",
    refundTitle: "Refund Policy (14 Days) — Tuulik",
    refundDescription:
      "14-day refund policy and subscription cancellation rules for optional Tuulik Cloud AI orders processed by Paddle.com.",
    sponsorTitle: "Sponsor Open Source — Tuulik",
    sponsorDescription:
      "Voluntary sponsorship to support the GPL-3.0 open-source Tuulik desktop email client. Separate from Tuulik Cloud AI and not processed through Paddle.",
    keywords:
      "Tuulik, private AI email client, Gmail desktop client, Outlook desktop client, free email client, local AI email, email translation, privacy email client, IMAP client for Mac, Windows email client, open source email client",
    ogImageAlt: "Tuulik — Quiet email, powered by private AI",
    applicationSubCategory: "Email & Productivity Client",
    alternateNames: ["tuulik", "Tuulik Mail", "风铃"],
    featureList: [
      "Three-tier notifications: Instant alerts, calm Digest summaries, and Silent filing",
      "Cross-language summaries, inline AI translation, and context-aware reply drafts",
      "Approval cards before bulk cleanup, archive, or delete operations",
      "Connects Gmail, Outlook, iCloud, Fastmail, Yahoo, and any IMAP inbox",
      "Free open-source desktop app with built-in local AI and OS keychain encryption",
    ],
  },
  nav: {
    logoAlt: "Tuulik logo",
    home: "Home",
    features: "Features",
    pricing: "Pricing",
    safety: "Privacy & Security",
    download: "Download",
    changelog: "Changelog",
    privacy: "Privacy",
    installCta: "Download",
    languageLabel: "Language",
    sponsorLabel: "Sponsor open source",
    sponsorTooltip: "Buy me a coffee",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    menu: "Toggle navigation menu",
  },
  hero: {
    headline: "Quiet email, powered by private AI.",
    subcopy:
      "Bring Gmail, Outlook, iCloud, and IMAP into one calm desktop app. Tuulik sorts urgent mail from noise, summarizes and translates threads, and drafts replies — always asking before it archives or deletes. Free app, built-in local AI included, and your mail stays on your computer.",
  },
  smartDownload: {
    defaultLabel: "Download Tuulik",
    forOsLabel: {
      macos: "Download for macOS",
      windows: "Download for Windows",
      linux: "Download for Linux",
    },
    archLabels: {
      macos: {
        aarch64: "Apple Silicon",
        x86_64: "Intel",
      },
      windows: {
        aarch64: "ARM64",
        x86_64: "x64",
      },
      linux: {
        aarch64: "ARM64",
        x86_64: "x64",
      },
    },
    macosNotice: {
      title: "One quick step on first launch (macOS)",
      body: "Tuulik isn't Apple-notarized yet. After dragging it into Applications, run this once in Terminal if macOS blocks opening:",
      command: "xattr -dr com.apple.quarantine /Applications/Tuulik.app",
      copyLabel: "Copy command",
      copiedLabel: "Copied",
      guideLabel: "Install guide",
      dismissLabel: "Dismiss",
    },
  },
  home: {
    titleStrip: {
      otherPlatforms: "Other platforms & install guide",
    },
    demo: {
      windowTitle: "Tuulik",
      sampleBadge: "Interactive demo · sample data",
      restartTour: "Restart tour",
      desktopOnlyNote: "Open on a desktop to try the full interactive app",
      posterAlt:
        "Tuulik desktop app showing connected mailboxes on the left, smart sorted inbox in the center, and email reading pane on the right",
    },
    providers: {
      title: "Works with the inboxes you already use",
      subtitle: "Connect directly to your mail servers — no forwarding, no middleman.",
      moreNote:
        "Also supports QQ Mail, NetEase 163 / 126, Naver Mail, Feishu, Alimail, and any standard IMAP server.",
      items: [
        { id: "gmail", label: "Gmail" },
        { id: "outlook", label: "Outlook / 365" },
        { id: "icloud", label: "iCloud" },
        { id: "fastmail", label: "Fastmail" },
        { id: "yahoo", label: "Yahoo Mail" },
        { id: "custom", label: "Any IMAP" },
      ],
    },
    features: {
      title: "All the help of AI. None of the noise or guesswork.",
      subtitle:
        "Designed for people who live in their inbox — not for tweaking filters or copying text into a chatbot.",
      interactiveBadge: "Try it",
      pillars: {
        triage: {
          index: "01",
          title: "Only important mail rings — and it learns from one click",
          body: "Codes, security alerts, and key people ring right away. Work updates wait in a calm Digest. Newsletters and promos file away silently. Move any message once and Tuulik remembers similar mail locally.",
          allTab: "All",
          labels: {
            instant: "Instant",
            digest: "Digest",
            silent: "Silent",
          },
          messages: [
            {
              tier: "instant",
              from: "Sarah Jenkins",
              subject: "Re: Q1 client proposal — final sign-off",
              time: "2m ago",
              verdict: "Ring right away",
            },
            {
              tier: "instant",
              from: "Security Alert",
              subject: "Your verification code: 849216",
              time: "5m ago",
              verdict: "Ring right away",
            },
            {
              tier: "digest",
              from: "Linear",
              subject: "4 tasks moved to Ready for Review",
              time: "28m ago",
              verdict: "18:00 Digest",
            },
            {
              tier: "digest",
              from: "Stripe Billing",
              subject: "Receipt for Invoice #INV-2026-1204",
              time: "1h ago",
              verdict: "18:00 Digest",
            },
            {
              tier: "silent",
              from: "Weekend Briefing",
              subject: "Issue #590 — Weekly roundup & partner offers",
              time: "3h ago",
              verdict: "Filed silently",
            },
          ],
          learnPrompt: "Click once to change how future mail from this sender behaves:",
          learnSender: "billing@cloudservice.example",
          learnDefaultTier: "silent",
          learnedTemplate: "Saved locally · Future mail from {sender} goes straight to {tier}",
        },
        language: {
          index: "02",
          title: "Read, summarize & reply across languages",
          body: "Open a long foreign-language thread and see the key takeaways, a natural translation right alongside the original, and a ready-to-edit reply draft — without leaving your inbox.",
          tabs: {
            original: "Original (JA)",
            translated: "Summary & translation",
            reply: "Reply draft",
          },
          sender: "Kenji Sato · Kaze Partners",
          senderEmail: "k.sato@kaze-partners.jp",
          time: "14m ago",
          originalLangBadge: "Japanese",
          originalSubject: "Q1共同プロジェクトのスケジュールおよび見積もり確認のお願い",
          originalBody:
            "Alex様\n\nいつもお世話になっております。Kaze Partnersの佐藤です。来月開始予定のQ1共同プロジェクトについて、添付のスケジュール案と概算見積もりをご確認いただけますでしょうか。問題なければ今週金曜までに合意書を送付いたします。",
          translatedLangBadge: "Translated to English",
          translatedSubject: "Q1 joint project schedule and estimate review",
          translatedBody:
            "Hi Alex,\n\nThanks for your continued partnership. Could you review the attached timeline and preliminary estimate for the Q1 joint project starting next month? If everything looks good, we will send over the final agreement by this Friday.",
          summaryTitle: "Key points",
          summaryBullets: [
            "Review attached Q1 timeline and cost estimate",
            "Confirm by Friday so they can send the final agreement",
          ],
          replyBadge: "Draft ready · Review before sending",
          replyToLabel: "To: Kenji Sato <k.sato@kaze-partners.jp>",
          replyDraft:
            "Hi Kenji,\n\nThanks for sending these over. I'll review the timeline and estimate today and get back to you before Thursday so we stay on track for Friday's agreement.\n\nBest,\nAlex",
          replySendNote: "Tuulik never sends mail on its own — edit or confirm when ready.",
        },
        approval: {
          index: "03",
          title: "AI clears the clutter. Nothing changes without your okay.",
          body: "Ask Tuulik to summarize invoices or clear out months of promotions. Read-only work happens immediately, whitelisted contacts stay locked, and every archive or delete waits for your confirmation card.",
          batches: [
            {
              id: "promos",
              label: "Promotions & sales",
              sender: "offers@retail-weekly.example",
              count: 128,
            },
            {
              id: "digests",
              label: "Expired event notices",
              sender: "events@summit.example",
              count: 43,
            },
          ],
          protectedSender: "Sarah Jenkins · Payroll & Legal",
          protectedBadge: "Protected",
          actionTemplate: "Preview & clean {count}",
          emptyAction: "Select a batch",
          confirmedTitle: "Queued for your final confirmation",
          confirmedNote:
            "Nothing is deleted until you approve. Protected senders are never touched.",
          assistantPrompt: "Archive those 14 promotional newsletters from last week",
          pendingTitle: "Archive 14 promotional messages",
          pendingBadge: "Needs approval",
          confirmBtn: "Approve",
          rejectBtn: "Decline",
          approvedMsg: "Done — 14 promotional messages archived.",
          rejectedMsg: "Cancelled — your mailbox was left untouched.",
          resetBtn: "Reset",
        },
        privacy: {
          index: "04",
          title: "Private by design. Free app, your choice of AI.",
          body: "Tuulik connects straight to your mailbox over encrypted TLS/SSL with no email relay servers. Run built-in local AI or your own API key for free — or choose optional Tuulik Cloud AI when you want zero-setup summaries, translation, and drafts.",
          deviceLabel: "Your computer",
          deviceSub: "Local mail store · OS keychain encryption",
          badge: "Direct encrypted link · 0 mail relay servers",
          providers: [
            { id: "gmail", label: "Gmail" },
            { id: "outlook", label: "Outlook" },
            { id: "icloud", label: "iCloud" },
            { id: "fastmail", label: "Fastmail" },
          ],
          tiers: {
            freeTitle: "Desktop app + Local / BYOK AI",
            freeBadge: "Free · Open source",
            freeBody:
              "Every core email feature, built-in local models, and bring-your-own API keys are free to use under GPL-3.0.",
            managedTitle: "Optional Tuulik Cloud AI",
            managedBadge: "From $4.99/mo",
            managedBody:
              "Zero-setup cloud AI for instant triage, summaries, translation, and drafting without managing models or keys.",
            managedLinkLabel: "View pricing",
          },
        },
      },
    },
    install: {
      title: "Ready for a calmer inbox?",
      subtitle:
        "Free desktop app for macOS, Windows & Linux. Set up your first inbox in under a minute.",
      cliHint: "Prefer installing from the terminal?",
      cliLinkLabel: "View CLI & checksums on the Download page",
      commandLabel: "Or install with one command (automatically picks the right build)",
      tabs: {
        unix: "macOS · Linux",
        windows: "Windows",
      },
      detectedTag: "This device",
      copy: "Copy",
      copied: "Copied",
      allPackages: "All installers & install guide",
    },
    founderNote: {
      eyebrow: "Why I built Tuulik",
      title: "Your inbox shouldn't depend on a startup staying alive.",
      paragraphs: [
        "Most AI email apps ask you to hand over your entire correspondence to a third-party cloud, then charge a steep monthly fee to cover their server bills. That made some sense when models were expensive. It makes less sense now that execution is cheap and the real bottleneck is your own judgment and approval.",
        "Because Tuulik runs directly against your mail provider with no mail-relay servers to keep alive, it won't shut down on your inbox even if I ever stopped updating it. The desktop app stays free and open source; optional paid Tuulik Cloud AI funds ongoing maintenance for people who would rather not manage keys or local models.",
      ],
      signature: "— JsonLee12138, creator of Tuulik",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "Is Tuulik free?",
          a: "Yes. The Tuulik desktop app is completely free and open source under GPL-3.0-only, and you can use built-in local AI or connect your own API key at no cost. For people who want zero-setup AI without downloading models or managing keys, optional Tuulik Cloud AI plans start at $4.99/month plus applicable tax (cancel anytime).",
          link: {
            label: "View Pricing",
            href: "/pricing/",
          },
        },
        {
          q: "What about my phone — is there a mobile app?",
          a: "Native iOS and Android apps are on the roadmap. In the meantime, because Tuulik organizes, archives, and cleans up your inbox over standard IMAP, your phone's existing Gmail or Apple Mail app stays noticeably cleaner too.",
        },
        {
          q: "Which email providers are supported?",
          a: "Gmail / Google Workspace, Outlook / Microsoft 365, iCloud, Fastmail, Yahoo Mail, Naver Mail, QQ Mail, NetEase 163 / 126, Feishu, Alimail, and any standard IMAP mailbox.",
        },
        {
          q: "Where is my email stored?",
          a: "Only on your own computer. Tuulik connects straight to your email provider with no mail relay servers; sign-in credentials are encrypted on your machine and protected by your system keychain.",
        },
        {
          q: "What are the Gmail permissions used for?",
          a: "Only to send, receive, sync, search, and organize email on your computer and show your account address. Tuulik never reads your contacts, calendar, or Drive, never uses Google data for ads or AI model training, and never sells or shares it with anyone. Content from a single message is sent directly from your device only if you configure a third-party AI service and manually ask for a summary or draft. See the Privacy Policy for full details.",
          link: {
            label: "Privacy Policy",
            href: "/privacy/",
          },
        },
        {
          q: "Does Tuulik collect analytics or crash reports?",
          a: "Tuulik does not collect behavioral analytics, ads, or email content. It includes optional, PII-scrubbed crash and error diagnostics (Sentry) that send only allowlisted event codes so bugs can be fixed — you can turn this off anytime in Settings → Privacy.",
        },
        {
          q: "What if macOS says Tuulik is damaged or from an unidentified developer?",
          a: "The macOS build is not yet notarized by Apple. After dragging Tuulik into Applications, run `xattr -dr com.apple.quarantine /Applications/Tuulik.app` in Terminal once before opening — or use the one-line installer on the Download page, which avoids this step.",
        },
      ],
    },
  },
  sponsorPage: {
    eyebrow: "Independent · GPL-3.0-only",
    title: "Keep Tuulik calm, local, and independent.",
    subtitle:
      "Building an email app without cloud lock-in or investor pressure is a deliberate choice. The desktop client, local AI, and BYOK are free forever. If Tuulik gave you a quieter morning and you feel like buying me a coffee, leave a one-time tip here — zero perks, zero guilt.",
    whatItFundsTitle: "What a coffee actually supports",
    whatItFunds: [
      {
        title: "Local-first core, free forever",
        body: "Direct IMAP sync, SQLite + FTS5 search, OS keychain storage, and human approval cards stay open under GPL-3.0-only.",
      },
      {
        title: "Cross-platform builds & signing",
        body: "Keeping macOS, Windows, and Linux installers healthy, reproducible, and ready for Apple notarization and release hosting.",
      },
      {
        title: "Unrushed, opinionated craft",
        body: "Time to fix small annoyances, tighten triage rules, and say no to noisy features that do not earn a place in your inbox.",
      },
    ],
    freeWaysTitle: "No tip needed — free ways that help just as much",
    freeWays: [
      { label: "Star on GitHub", href: "https://github.com/JsonLee12138/Tuulik" },
      { label: "Report a bug or idea", href: "https://github.com/JsonLee12138/Tuulik/issues" },
    ],
    separationTitle: "Separate from commercial billing & Paddle",
    separationBody:
      "Voluntary tips only support the GPL-3.0-only open-source desktop client. They do not grant any commercial entitlements, hosted AI credits, or service-level commitments, are completely unrelated to Tuulik Cloud AI paid plans, and are not processed through Paddle.com.",
    pricingRedirectLabel:
      "Looking for zero-config hosted AI with a compliant tax invoice and 14-day refund policy?",
    pricingRedirectCta: "View Tuulik Cloud AI pricing",
    channelsTitle: "Voluntary sponsorship channel",
    kofiTitle: "Buy me a coffee on Ko-fi",
    kofiBody:
      "Leave a one-time voluntary tip on Ko-fi. No subscription, no account required — just a quick thank-you to keep the open-source app moving.",
    kofiCta: "Buy me a coffee",
    kofiCaption: "One-time voluntary tip · No commercial perks",
    wechatTitle: "",
    wechatBody: "",
    wechatAlt: "",
    wechatCaption: "",
  },
  downloadPage: {
    eyebrow: "Desktop Releases",
    title: "Download Tuulik",
    subtitle:
      "Free, open-source desktop installers for macOS, Windows, and Linux. Optional Tuulik Cloud AI is available on the Pricing page; mobile apps for iOS and Android are planned.",
    channelStable: "Stable",
    channelBeta: "Beta Preview",
    publishedLabel: "Published",
    recommendedBadge: "Recommended for your device",
    detectedLabel: "Detected",
    downloadBtn: "Download",
    otherFormatsLabel: "Other formats for this architecture",
    cliToggleLabel: "Prefer command-line install? (macOS / Linux / Windows)",
    allPlatformsToggleShow: "Show all platforms & architectures",
    allPlatformsToggleHide: "Hide full platform matrix",
    verifyTitle: "Verify your download",
    verifyBody:
      "Every Tuulik release publishes per-asset `.sha256` files and a combined `SHA256SUMS` manifest on GitHub Releases.",
    checksumBtn: "Download SHA256SUMS",
    releaseNotesBtn: "GitHub Release",
    noArtifacts: "No installers published for this channel yet.",
    mobileRoadmapTitle: "Mobile Apps (iOS & Android)",
    mobileRoadmapBadge: "Planned",
    mobileRoadmapBody:
      "Tuulik currently ships for Desktop only. Because sorting and cleanup sync back via standard IMAP, your existing mobile mail app stays cleaner today while native iOS and Android apps are built next.",
    mobileTargets: ["iOS (iPhone & iPad) — Planned", "Android — Planned"],
    sourceLabels: {
      "client-hints": "Client Hints",
      ua: "User-Agent",
      webgl: "WebGL GPU probe",
      default: "Default fallback",
    },
    archLabels: {
      aarch64: "ARM64 / Apple Silicon",
      x86_64: "x86_64 (64-bit)",
      universal: "Universal",
    },
    guide: {
      title: "How to install",
      copyCommand: "Copy",
      copiedCommand: "Copied",
      os: {
        macos: [
          {
            title: "Download the .dmg installer",
            body: "Choose Apple Silicon for M1 or newer Macs, or Intel for older Macs — the button above picks the right one automatically.",
          },
          {
            title: "Drag into Applications",
            body: "Open the downloaded .dmg file and drag Tuulik into your Applications folder.",
          },
          {
            title: "Clear quarantine before first launch",
            body: "Tuulik is not yet notarized by Apple. Run this command once in Terminal before opening, or use the command-line installer above (which skips this step).",
            commands: ["xattr -dr com.apple.quarantine /Applications/Tuulik.app"],
          },
        ],
        windows: [
          {
            title: "Download the installer",
            body: "Pick x64 for most Windows PCs (or ARM64 for Snapdragon / Surface devices). The -setup.exe installer is recommended.",
          },
          {
            title: "Run the installer",
            body: "Double-click to install. If Windows Defender SmartScreen appears (“Windows protected your PC”), click “More info” and then “Run anyway”.",
          },
          {
            title: "Open Tuulik",
            body: "Launch Tuulik from the Start Menu and connect your first mailbox.",
          },
        ],
        linux: [
          {
            title: "Pick the format for your distro",
            body: "Choose .deb for Debian / Ubuntu, .rpm for Fedora / RHEL, or AppImage for any other Linux distribution.",
          },
          {
            title: "Install or run",
            body: "Install the package with your package manager, or make the AppImage executable and run it directly.",
            commands: [
              "sudo apt install ./tuulik-*.deb",
              "sudo dnf install ./tuulik-*.rpm",
              "chmod +x tuulik-*.AppImage && ./tuulik-*.AppImage",
            ],
          },
          {
            title: "Open Tuulik",
            body: "Launch Tuulik from your application menu and add your first email account.",
          },
        ],
      },
    },
  },
  changelogPage: {
    eyebrow: "Release History",
    title: "Changelog",
    subtitle: "Desktop releases, fixes, and improvements synced from GitHub.",
    liveSyncedBadge: "Live from GitHub Releases",
    bundledBadge: "Snapshot bundled at build",
    prereleaseBadge: "Beta",
    stableBadge: "Stable",
    filterStable: "Stable",
    filterAll: "All",
    filterBeta: "Beta",
    viewOnGithub: "View release on GitHub",
    emptyState: "No release notes available yet.",
    sectionLabels: {
      features: "Features",
      fixes: "Fixes",
      improvements: "Highlights",
    },
  },
  privacyPage: {
    eyebrow: "Legal & Compliance",
    title: "Privacy Policy",
    subtitle:
      "How the Tuulik desktop email client, official website, and optional Tuulik Cloud AI service access, use, store, retain, and delete your data.",
    effectiveDate: "Last updated: December 28, 2026",
    limitedUseBadge: "Google API Services User Data Policy (Limited Use) Compliant",
    tocTitle: "Contents",
    facts: [
      { label: "Data Controller", value: "Junsong Li (Tuulik / JsonLee12138)" },
      { label: "Entity Type", value: "Individual / Sole Proprietor" },
      { label: "Country", value: "China" },
      {
        label: "Contact",
        value: "lijunsong2@gmail.com",
        href: "mailto:lijunsong2@gmail.com",
      },
    ],
    overview: {
      title: "Privacy & security, in plain words",
      items: [
        {
          title: "Your mail stays on your computer",
          body: "Tuulik connects straight to your email provider. Synchronized messages, attachments, and search indexes stay on your device — we run no servers holding your mail.",
        },
        {
          title: "Sign-in credentials are encrypted locally",
          body: "Your login tokens (including Google OAuth tokens) are encrypted on your computer and protected by your operating system's native keychain — never uploaded.",
        },
        {
          title: "Google data is used only for email",
          body: "Gmail permissions are used solely to sync, read, search, organize, and send your email locally under the Google API Services User Data Policy (including Limited Use). Never used for ads or AI training, and never sold or shared.",
        },
        {
          title: "Transparent, toggleable diagnostics",
          body: "Zero ads or behavioral analytics. PII-scrubbed crash diagnostics (Sentry) send only allowlisted error codes — never email content or tokens — and can be turned off anytime in Settings → Privacy.",
        },
      ],
    },
    sections: [
      {
        id: "overview",
        heading: "1. Overview, Data Controller & Local-First Architecture",
        paragraphs: [
          "This Privacy Policy applies to the Tuulik desktop email client, optional Tuulik Cloud AI hosted gateway, and the official website at https://tuulik.jsonlee12138.com/, operated by Junsong Li (operating as Tuulik / GitHub: JsonLee12138), an Individual / Sole Proprietor based in China (contact: lijunsong2@gmail.com). Tuulik is publicly downloadable desktop software for macOS, Windows, and Linux (mobile apps for iOS and Android are planned for future release) with no website login required to browse product information, pricing (https://tuulik.jsonlee12138.com/pricing/), documentation, downloads, Privacy Policy, Refund Policy, or Terms of Service (https://tuulik.jsonlee12138.com/terms/).",
          "Tuulik operates directly on your local computer and connects straight to your email providers over encrypted TLS/SSL connections. Tuulik does not run any cloud email proxy, behavioral analytics service, advertising tracker, or remote database storing your emails or OAuth credentials. Optional, PII-scrubbed error diagnostics via Sentry are described in Section 5 and can be disabled at any time in Settings → Privacy.",
        ],
      },
      {
        id: "google-data-accessed",
        heading: "2. Google User Data Collected & Accessed",
        paragraphs: [
          "When you connect a Gmail or Google Workspace account via Google OAuth 2.0, Tuulik requests only the minimum OAuth scopes required to operate as a native desktop email client:",
        ],
        bullets: [
          "`openid` and `email` (`https://www.googleapis.com/auth/userinfo.email`): reads your primary Google Account email address and account identifier so Tuulik can label your connected mailbox.",
          "`https://mail.google.com/`: standard IMAP and SMTP XOAUTH2 permission required for an offline-capable desktop mail client to synchronize mailbox folders and labels, download message headers/bodies/attachments, search mail locally, and send or organize email at your command.",
          "Data NOT collected: Tuulik does not request access to Google Contacts, Google Calendar, Google Drive, Google Photos, browser history, device contacts, or advertising identifiers.",
        ],
      },
      {
        id: "how-data-is-used",
        heading: "3. Purpose of Use & Prohibited Conduct Compliance",
        paragraphs: [
          "Tuulik uses Google user data solely to deliver user-requested email client capabilities on your own device and strictly adheres to the Google APIs Terms of Service:",
        ],
        bullets: [
          "Synchronizing folders, threads, flags/labels, attachments, and drafts between Google's IMAP/SMTP servers and your local computer.",
          "Indexing messages locally in SQLite + FTS5 so you can perform fast full-text search offline.",
          "Composing, replying, forwarding, archiving, starring, marking read/unread, and queuing cleanup reviews strictly under your explicit confirmation.",
          "Sorting incoming notifications into Instant, Digest, or Silent tiers via on-device deterministic rules and optional local inference.",
          "Strict Non-Abuse Guarantee: Tuulik processes email correspondence only. It never uses Google user data for targeted advertising, data brokerage, credit/lending decisions, generalized AI/ML model training, or image generation / AI-generated non-consensual intimate imagery (NCII).",
        ],
      },
      {
        id: "storage-security",
        heading: "4. Local Data Storage & Cryptographic Protection",
        paragraphs: [
          "Synchronized message headers, attachments, cached message bodies, and full-text search indexes are stored exclusively inside your local application data directory (`tuulik.db` SQLite database) on your device.",
          "OAuth 2.0 access tokens, refresh tokens, and client credentials are encrypted at rest with AES-256-GCM using an HMAC-SHA256 derived subkey and OS user-bound Additional Authenticated Data (AAD). Only a single 32-byte master root secret is stored in your operating system's native credential store (macOS Keychain, Windows Credential Manager, or Linux Secret Service). Secrets in memory are zeroized on drop.",
        ],
      },
      {
        id: "sharing-ai",
        heading: "5. Data Sharing, Crash Diagnostics & Optional Tuulik Cloud AI",
        paragraphs: [
          "Tuulik never sells, rents, discloses, or transfers your email content or Google user data to advertisers, data brokers, analytics vendors, or third parties.",
          "Optional Crash & Error Diagnostics (Sentry): Starting in v1.4.0, Tuulik sends PII-scrubbed diagnostic events via a single rate-limited Rust egress using Sentry. Events contain only allowlisted error codes, application version, and operating system metadata. Email subjects, bodies, attachments, sender/recipient addresses, and OAuth tokens are strictly stripped and never transmitted. You can disable diagnostics at any time in Settings → Privacy (default enabled).",
          "Default on-device triage (L0 deterministic rules and optional local Laya ONNX classifier / local Qwen model via llama-server) executes completely offline on your hardware. Only if you explicitly enable and invoke an external generative AI API endpoint, local CLI, or the optional Tuulik Cloud AI service for a specific summary, translation, or reply draft is the minimal redacted email context required for that single request sent to the hosted gateway and upstream inference provider.",
          "Tuulik Cloud AI never stores your email bodies on developer servers and never uses your correspondence or Google user data to train AI or machine learning models, in strict compliance with Google API Services User Data Policy (Limited Use). For authentication, abuse prevention, and entitlement verification, the gateway stores only minimal non-email metadata: order/subscription ID, plan status, expiry timestamp, buyer email, and hashed redemption codes (when applicable).",
        ],
      },
      {
        id: "payment-data",
        heading: "6. Payment & Billing Data Processing (Paddle.com)",
        paragraphs: [
          "When you purchase optional Tuulik Cloud AI, payments, billing addresses, tax calculations, and compliant invoices are processed by our Merchant of Record, Paddle.com. The developer does NOT access, collect, or store your full credit/debit card numbers, CVV codes, or bank account credentials.",
          "Paddle.com processes your payment and tax data under its own Privacy Policy. Our backend receives only non-sensitive webhook metadata (transaction/subscription ID, status, plan, expiry date, and buyer email) to provision and maintain your entitlement.",
        ],
        links: [
          {
            label: "Paddle Privacy Policy",
            href: "https://www.paddle.com/legal/privacy",
            external: true,
          },
          {
            label: "Paddle Buyer Terms",
            href: "https://www.paddle.com/legal/terms",
            external: true,
          },
        ],
      },
      {
        id: "website-storage",
        heading: "7. Website Access Logs & Browser Storage",
        paragraphs: [
          "The official website runs on Cloudflare Workers and Pages. Cloudflare may process basic HTTP access logs (IP address, request path, timestamp, and user-agent) for security, DDoS protection, and regional routing. This website uses zero third-party cross-site advertising or tracking cookies.",
        ],
        bullets: [
          "`localStorage`: stores your theme preference (`tuulik-theme`) and manually selected language (`tuulik-locale`).",
          "`sessionStorage`: caches release metadata and the detected country code (`tuulik-region-country-v1`) for automatic regional pricing display.",
        ],
      },
      {
        id: "limited-use",
        heading: "8. Google API Services User Data Policy (Limited Use)",
        paragraphs: [
          "Tuulik's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.",
        ],
        link: {
          label: "Read Google API Services User Data Policy",
          href: "https://developers.google.com/terms/api-services-user-data-policy",
        },
      },
      {
        id: "retention-deletion",
        heading: "9. Data Retention, Deletion & GDPR / CCPA Rights",
        paragraphs: [
          "Local Mail Retention: All synchronized messages and tokens stay strictly on your local computer with zero mail retained on developer infrastructure. Local cached data remains on your device only until you remove the account or delete the local database.",
          "Cloud Metadata Retention: Non-email subscription/entitlement metadata and minimal gateway request logs for abuse prevention are retained only while your entitlement is active and as required for accounting, tax, or legal obligations (typically up to 30 days for operational rate-limit logs and longer only where required by law).",
          "Depending on your jurisdiction (including GDPR in the EEA/UK and CCPA/CPRA in California), you have the right to request access, correction, portability, or deletion of personal metadata we hold about you. Send requests to lijunsong2@gmail.com; we respond within 30 days.",
        ],
        bullets: [
          "In-app Account Deletion: Removing a Gmail account in Tuulik Settings immediately purges its encrypted OAuth tokens and deletes its synced messages and FTS5 index entries from local SQLite storage.",
          "Manual Wipe: Deleting Tuulik's local application data folder permanently removes all cached messages and encrypted credential files from your machine.",
          "Google OAuth Revocation: You may revoke Tuulik's access to your Google Account at any time via your Google Account Permissions page (https://myaccount.google.com/permissions).",
        ],
        link: {
          label: "Manage Google Account Permissions",
          href: "https://myaccount.google.com/permissions",
        },
      },
      {
        id: "scope-contact",
        heading: "10. Platform Scope, Policy Updates & Contact",
        paragraphs: [
          "Tuulik currently supports Desktop platforms (macOS, Windows, and Linux). Upcoming Mobile releases (iOS and Android) will use the same local-first encrypted architecture and remain governed by this Privacy Policy. Material changes to this policy will be posted on https://tuulik.jsonlee12138.com/privacy/ with an updated revision date.",
          "If you have any questions about this Privacy Policy, Google API data handling, or your privacy rights, contact Junsong Li (Tuulik / JsonLee12138) directly at lijunsong2@gmail.com.",
        ],
        link: {
          label: "Contact lijunsong2@gmail.com",
          href: "mailto:lijunsong2@gmail.com",
        },
      },
    ],
    relatedLinksHeading: "Related policies",
  },
  termsPage: {
    eyebrow: "Legal",
    title: "Terms of Service",
    subtitle:
      "Terms governing the Tuulik desktop email client, official website, and optional paid Tuulik Cloud AI service.",
    effectiveDate: "Last updated: December 28, 2026",
    tocTitle: "Contents",
    facts: [
      { label: "Operator", value: "Junsong Li (Tuulik / JsonLee12138)" },
      { label: "Entity Type", value: "Individual / Sole Proprietor" },
      { label: "Country", value: "China" },
      {
        label: "Contact",
        value: "lijunsong2@gmail.com",
        href: "mailto:lijunsong2@gmail.com",
      },
    ],
    callout: {
      title: "Merchant of Record — Paddle.com",
      body: "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. Purchases are also governed by the Paddle Buyer Terms.",
      links: [
        {
          label: "Paddle Buyer Terms",
          href: "https://www.paddle.com/legal/terms",
          external: true,
        },
        {
          label: "Refund Policy (14 days)",
          href: "/refund/",
        },
      ],
    },
    sections: [
      {
        id: "operator-license",
        heading: "1. Operator Identity, Open-Source & Paid Service Boundary",
        paragraphs: [
          "Tuulik (https://tuulik.jsonlee12138.com) is operated by Junsong Li (operating as Tuulik / GitHub: JsonLee12138), an Individual / Sole Proprietor located in China (contact: lijunsong2@gmail.com).",
          "These Terms draw a clear line between our open-source software and our optional commercial service:",
        ],
        bullets: [
          "Tuulik Desktop App & Rust Core: free, open-source software licensed under the GNU General Public License v3.0 (GPL-3.0-only). Local sync, built-in local AI, and bring-your-own API key (BYOK) usage remain free under GPL-3.0-only.",
          "Tuulik Cloud AI (Optional Paid Service): an independent, optional hosted AI gateway providing zero-config triage, summaries, translation, and reply drafts, governed by these Terms of Service.",
          "Official Website (`tuulik-site`): licensed separately under the MIT License.",
        ],
      },
      {
        id: "mor",
        heading: "2. Merchant of Record (Paddle.com)",
        paragraphs: [
          "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. Purchases are also governed by the Paddle Buyer Terms https://www.paddle.com/legal/terms.",
        ],
        links: [
          {
            label: "Paddle Buyer Terms",
            href: "https://www.paddle.com/legal/terms",
            external: true,
          },
          {
            label: "Paddle Privacy Policy",
            href: "https://www.paddle.com/legal/privacy",
            external: true,
          },
        ],
      },
      {
        id: "billing-renewal",
        heading: "3. Pricing, Auto-Renewing Subscriptions & Cancellation",
        paragraphs: [
          "All listed Tuulik Cloud AI prices on https://tuulik.jsonlee12138.com/pricing/ exclude applicable local taxes (tax-exclusive). Applicable VAT, Sales Tax, or JCT is calculated and added at checkout by Paddle.com based on your billing location.",
          "Subscriptions are billed in advance on a recurring monthly or yearly cycle and renew automatically until cancelled. If pricing changes for an active plan, we will provide advance notice before the next renewal date.",
        ],
        bullets: [
          "How to cancel: You may cancel anytime via the Paddle Customer Portal link in your order receipt email, or by emailing lijunsong2@gmail.com.",
          "Effect of cancellation: No future billing cycles will be charged after cancellation. You retain access until the end of the current paid period. Eligible refunds are governed by our 14-day Refund Policy (/refund/).",
          "After expiry: Your local desktop app, IMAP/SMTP mailboxes, local AI, and BYOK features continue to work with zero lock-in.",
        ],
        links: [
          { label: "View Pricing", href: "/pricing/" },
          { label: "Refund Policy (14 days)", href: "/refund/" },
        ],
      },
      {
        id: "fair-use",
        heading: "4. Fair Use Policy (FUP)",
        paragraphs: [
          "To keep Tuulik Cloud AI reliable and fairly priced for all users, usage is subject to reasonable automated quotas and our three-state Fair Use Policy (`Normal` → `Light Mode` → `Limit Reached`). We may suspend or revoke access without refund in cases of abuse, including:",
        ],
        bullets: [
          "Automated scraping, high-frequency bot flooding, or scripted abuse of the hosted gateway.",
          "Using Tuulik Cloud AI as a general-purpose LLM proxy outside the Tuulik desktop client.",
          "Reverse-engineering, tampering with, or attempting to bypass rate limits, authentication, or billing controls.",
          "Reselling, sharing, or redistributing subscriptions, activation tokens, or API access.",
          "Any unlawful, infringing, harmful, or deceptive use.",
        ],
      },
      {
        id: "user-responsibility",
        heading: "5. Local Operation, Approvals & Email Disclaimer",
        paragraphs: [
          "Tuulik operates locally on your computer and connects directly to third-party email providers (such as Gmail, Outlook, iCloud, Fastmail, Yahoo, Naver, NetEase, and QQ Mail) and optional AI providers configured by you.",
          "You are responsible for maintaining the security of your device, complying with the terms of your email providers, and carefully reviewing every destructive or irreversible action (such as bulk cleanup, permanent deletion, or sending email) inside Tuulik's human approval cards before confirming.",
          'Both the software and optional Tuulik Cloud AI are provided "AS IS" and "AS AVAILABLE" without warranty of any kind, express or implied, including merchantability, fitness for a particular purpose, or uninterrupted availability. Always retain critical correspondence backups with your mail provider.',
        ],
      },
      {
        id: "contact",
        heading: "6. Governing Changes & Contact",
        paragraphs: [
          "We may update these Terms as the product evolves; material updates will be published at https://tuulik.jsonlee12138.com/terms/ with a new effective date.",
          "Questions regarding these Terms of Service or Tuulik Cloud AI may be directed to Junsong Li at lijunsong2@gmail.com or via GitHub Issues at https://github.com/JsonLee12138/Tuulik/issues.",
        ],
        links: [
          {
            label: "Contact lijunsong2@gmail.com",
            href: "mailto:lijunsong2@gmail.com",
          },
          {
            label: "GitHub Issues",
            href: "https://github.com/JsonLee12138/Tuulik/issues",
            external: true,
          },
        ],
      },
    ],
    relatedLinksHeading: "Related policies",
  },
  refundPage: {
    eyebrow: "Billing & Returns",
    title: "Refund Policy",
    subtitle:
      "Clear 14-day refund policy and subscription cancellation instructions for optional Tuulik Cloud AI purchases.",
    effectiveDate: "Last updated: December 28, 2026",
    tocTitle: "Contents",
    facts: [
      { label: "Refund Window", value: "14 days from purchase" },
      { label: "Merchant of Record", value: "Paddle.com" },
      { label: "Operator", value: "Junsong Li (Tuulik)" },
      {
        label: "Support Email",
        value: "lijunsong2@gmail.com",
        href: "mailto:lijunsong2@gmail.com",
      },
    ],
    callout: {
      title: "Aligned with Paddle Buyer Terms",
      body: "All Tuulik Cloud AI orders are processed by Paddle.com as our Merchant of Record. Returns and refunds follow our 14-day refund policy and the Paddle Buyer Terms (including statutory consumer withdrawal rights in the EU/UK).",
      links: [
        {
          label: "Paddle Buyer Terms",
          href: "https://www.paddle.com/legal/terms",
          external: true,
        },
        {
          label: "View Pricing",
          href: "/pricing/",
        },
      ],
    },
    sections: [
      {
        id: "window",
        heading: "1. 14-Day Refund Policy",
        paragraphs: [
          "We offer a 14-day refund policy on Tuulik Cloud AI orders processed through Paddle.com, consistent with the Paddle Buyer Terms and applicable statutory consumer protection rights (including EU and UK right of withdrawal).",
          "If Tuulik Cloud AI is not the right fit for your workflow, you may request a refund within 14 calendar days of the transaction date.",
        ],
      },
      {
        id: "how-to-request",
        heading: "2. How to Request a Refund",
        paragraphs: ["You can request a refund in either of the following ways:"],
        bullets: [
          "Self-service via Paddle: Open your Paddle order receipt email and use the Customer Portal / support link to submit a refund request directly to Paddle.com.",
          "By email: Write to lijunsong2@gmail.com with your Paddle Transaction ID and the email address used at checkout, and we will assist promptly.",
        ],
        links: [
          {
            label: "Email lijunsong2@gmail.com",
            href: "mailto:lijunsong2@gmail.com",
          },
        ],
      },
      {
        id: "timelines",
        heading: "3. Refund Processing Timelines",
        paragraphs: [
          "Approved refunds are issued back to your original payment method by Paddle.com:",
        ],
        bullets: [
          "Credit / debit cards: typically 3–5 business days (up to 5–10 business days depending on your card issuer).",
          "PayPal: typically within 48 hours of approval.",
        ],
      },
      {
        id: "cancellation",
        heading: "4. Cancelling Auto-Renewing Subscriptions",
        paragraphs: [
          "You may cancel your monthly or yearly Tuulik Cloud AI subscription at any time via the Paddle Customer Portal (linked from your receipt email) or by emailing lijunsong2@gmail.com.",
        ],
        bullets: [
          "Cancellation stops all future renewal charges immediately.",
          "If you cancel within 14 days of your charge, you may request a refund under Section 1 above.",
          "If you cancel after the 14-day window, no further charges occur and your Tuulik Cloud AI access remains active until the end of your current paid billing period.",
          "After cancellation or expiry, your free GPL-3.0-only desktop client, local AI, and BYOK settings continue working normally.",
        ],
      },
      {
        id: "fair-use-exceptions",
        heading: "5. Fraud Prevention & Legal Compliance",
        paragraphs: [
          "Refund eligibility remains subject to the Paddle Buyer Terms (https://www.paddle.com/legal/terms). We reserve the right to review repeated refund patterns or accounts suspended for deliberate Fair Use Policy abuse, automated gateway exploitation, or fraudulent chargebacks, strictly as permitted by applicable law.",
        ],
        links: [
          {
            label: "Paddle Buyer Terms",
            href: "https://www.paddle.com/legal/terms",
            external: true,
          },
          {
            label: "Terms of Service",
            href: "/terms/",
          },
        ],
      },
    ],
    relatedLinksHeading: "Related policies",
  },
  footer: {
    logoAlt: "Tuulik mark",
    etymologyTitle: "Tuulik · 风铃",
    etymologyBody:
      "Named after the Estonian word for windmill (and adapted in Chinese as 风铃, wind chime) — turning email back into calm motion that only rings when it matters.",
    groups: {
      product: "Product",
      legal: "Privacy & Legal",
      community: "Open Source",
    },
    links: {
      features: "Features",
      pricing: "Pricing",
      download: "Download Desktop",
      changelog: "Changelog",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      refund: "Refund Policy",
      sponsor: "Sponsor",
      github: "GitHub",
      releases: "Releases",
      issues: "Issues",
      email: "lijunsong2@gmail.com",
    },
    morNotice:
      "Orders, invoicing, and returns for Tuulik Cloud AI are handled by Paddle.com (Merchant of Record).",
    license: "Open-source under GPL-3.0-only · Desktop for macOS, Windows & Linux",
    copyright: "© 2026 Junsong Li (JsonLee12138) · Tuulik",
  },
};
