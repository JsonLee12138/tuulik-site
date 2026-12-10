import type { SiteCopy } from "./types";

export const en: SiteCopy = {
  locale: "en",
  localeLabel: "EN",
  htmlLang: "en",
  meta: {
    homeTitle: "Tuulik — Quiet, Privacy-First AI Email Client & Rust Daemon",
    homeDescription:
      "Open-source, local-first desktop email client for macOS, Windows, and Linux. Headless Rust IMAP daemon, 3-tier wind-chime notifications, local rule distillation, and safe MCP controls.",
    downloadTitle: "Download Tuulik — Desktop Builds for macOS, Windows & Linux",
    downloadDescription:
      "Download Tuulik desktop installers for macOS (Apple Silicon & Intel), Windows, and Linux with SHA-256 checksums. Mobile apps for iOS & Android are on the roadmap.",
    changelogTitle: "Changelog — Tuulik Release Notes",
    changelogDescription:
      "Release history, desktop build updates, and architecture milestones for Tuulik.",
    privacyTitle: "Privacy Policy — Tuulik",
    privacyDescription:
      "Tuulik Privacy Policy and Google API Services User Data Policy (Limited Use) disclosure. Local-first storage, OS Keychain encryption, and zero cloud relay.",
    termsTitle: "Terms of Service — Tuulik",
    termsDescription:
      "Terms of Service and open-source GPL-3.0 licensing terms for the Tuulik desktop email client.",
    demoTitle: "Live Interactive Demo — Tuulik Desktop Email Client",
    demoDescription:
      "Try Tuulik's real multi-account web workbench directly in your browser with simulated mailboxes and an interactive driver.js guided tour.",
    keywords:
      "Tuulik, tuulik, AI email client, Rust email daemon, privacy-first email, Tauri email client, Gmail OAuth desktop client, MCP email server, local-first email",
    ogImageAlt: "Tuulik — Quiet, Privacy-First AI Email Client",
    applicationSubCategory: "Email & Productivity Client",
    alternateNames: ["tuulik", "Tuulik Mail", "风铃"],
    featureList: [
      "Headless Rust IMAP IDLE background daemon with zero WebView idle footprint",
      "Wind-chime 3-tier notifications (Instant, Digest, Silent)",
      "Hybrid local-first AI triage with deterministic rule distillation",
      "OS Keychain single-root AES-256-GCM encrypted credential vault",
      "Built-in stdio MCP server with fail-closed L1-L3 approvals",
    ],
  },
  nav: {
    logoAlt: "Tuulik logo",
    home: "Overview",
    capabilities: "Architecture",
    safety: "Privacy & Security",
    download: "Download",
    changelog: "Changelog",
    privacy: "Privacy",
    demo: "Demo",
    installCta: "Download",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    menu: "Toggle navigation menu",
  },
  hero: {
    eyebrowPrefix: "Open Source · GPL-3.0",
    eyebrowTech: "Rust Daemon + Tauri v2",
    headlineLine1: "Email that rings",
    headlineLine2: "only when it matters.",
    subcopy:
      "Tuulik is an open-source, privacy-first desktop email client for Gmail and IMAP mailboxes. A headless Rust daemon syncs your folders locally, triages notifications into calm tiers, and keeps OAuth credentials encrypted on your machine — available now on Desktop, with Mobile coming next.",
    primaryCta: "Download for Desktop",
    secondaryCta: "View on GitHub",
    privacyCta: "Privacy Policy",
    termsCta: "Terms of Service",
    platformNote:
      "Desktop ready (macOS · Windows · Linux) · Mobile (iOS & Android) in roadmap on shared Rust core",
  },
  sandbox: {
    windowTitle: "Tuulik · Wind-Chime Workbench",
    daemonBadge: "Interactive Mock · Safe Local Sandbox",
    startTourBtn: "Start Interactive Tour",
    fullscreenBtn: "Open Fullscreen",
    backToSiteBtn: "Back to Overview",
    tourBannerLabel: "Real @tuulik/web UI · Offline mock data",
    mobileLaunchHint: "Launch the full multi-pane Tuulik workbench with driver.js guided tour",
    queuesLabel: "Chime Queues",
    accountsLabel: "Mailboxes",
    localNote: "Processed locally on device · 0 cloud hops",
    verdictLabel: "Local Triage Decision",
    accounts: [
      { name: "Gmail", protocol: "XOAUTH2" },
      { name: "NetEase 163", protocol: "RFC 2971" },
      { name: "QQ Mail", protocol: "Mod UTF-7" },
    ],
    tiers: {
      instant: {
        label: "Instant",
        badge: "Ring immediately",
        ruleLabel: "L0 Deterministic + L1 Local ONNX",
        summary: "VIP contacts, project escalations, and urgent alerts surface right away.",
        messages: [
          {
            from: "Alice Chen (Design Lead)",
            account: "Gmail",
            subject: "Re: Q1 Desktop Release Checklist & Architecture Notes",
            snippet: "Can we finalize the IMAP folder sync specs before Friday?",
            body: "Hi team — could you confirm the desktop IMAP folder sync checklist before Friday's milestone review? Tuulik classified this thread from a VIP contact in 0.4ms via a local L0 rule and surfaced it immediately without calling any external AI service.",
            tag: "VIP · Instant",
            pipeline: "L0 Rule",
            time: "Just now",
          },
          {
            from: "Sentry Alerts",
            account: "NetEase 163",
            subject: "Resolved: Sync worker latency spike (#412)",
            snippet: "Latency returned to 18ms across regional IMAP workers.",
            body: "Automated incident #412 has recovered and response latency returned to 18ms. Delivered immediately from IMAP IDLE push on NetEase 163 with zero polling delay.",
            tag: "Ops · Instant",
            pipeline: "L0 Rule",
            time: "4m ago",
          },
        ],
      },
      digest: {
        label: "Digest",
        badge: "Calm summary",
        ruleLabel: "L1 Laya ONNX / L2 Batch",
        summary: "Work updates, receipts, and collaboration threads batch into quiet summaries.",
        messages: [
          {
            from: "Linear",
            account: "Gmail",
            subject: "Tuulik · 4 issues moved to Ready for Review",
            snippet: "OAuth loopback flow, sync cursor guard, and release gates...",
            body: "Four workspace tasks moved to Ready for Review this hour. L1 Laya ONNX scored this collaboration thread as Digest so your focus stays uninterrupted until your next check-in window.",
            tag: "Work · Digest",
            pipeline: "L1 ONNX",
            time: "18m ago",
          },
          {
            from: "Cloudflare",
            account: "QQ Mail",
            subject: "Worker deployment succeeded: tuulik-site",
            snippet: "Preview and production routes are live with edge TLS.",
            body: "Production bundle deployed cleanly across Cloudflare edge routes for tuulik.jsonlee12138.com. Grouped into your afternoon engineering digest with no desktop toast popup.",
            tag: "Infra · Digest",
            pipeline: "L1 ONNX",
            time: "1h ago",
          },
        ],
      },
      silent: {
        label: "Silent",
        badge: "Distilled · 0 tokens",
        ruleLabel: "Auto-distilled L0 Sender Rule",
        summary:
          "Repetitive newsletters and promotions file quietly without interrupting your focus.",
        messages: [
          {
            from: "Weekly Rust Digest",
            account: "Gmail",
            subject: "Issue #590 — Zero-copy IMAP framing & Tokio tips",
            snippet: "Filed silently under Newsletters for weekend reading.",
            body: "This recurring newsletter matched an L0 rule distilled automatically from two earlier silent moves. Zero network calls and zero LLM tokens were spent classifying it.",
            tag: "Newsletter · Silent",
            pipeline: "L0 Distilled",
            time: "3h ago",
          },
          {
            from: "Cloud Store Receipts",
            account: "NetEase 163",
            subject: "Monthly promotional statement & partner offers",
            snippet: "Matched distilled sender rule; marked for optional review.",
            body: "Promotional billing notices from this sender were filed under Silent and queued for your weekly cleanup review window—never permanently deleted without confirmation.",
            tag: "Promo · Silent",
            pipeline: "L0 Distilled",
            time: "5h ago",
          },
        ],
      },
    },
    metrics: [
      { label: "Idle WebView RAM", value: "0 MB" },
      { label: "Vault Cipher", value: "AES-256-GCM" },
      { label: "Search Index", value: "SQLite FTS5" },
      { label: "Mobile Core", value: "Flutter Ready" },
    ],
  },
  capabilities: {
    sectionEyebrow: "Architecture",
    sectionTitle: "Built as a headless Rust core first, desktop UI second.",
    sectionSubtitle:
      "Closing the window unloads the WebView completely. Syncing, encryption, rule distillation, and MCP tooling stay inside a pure-Rust engine ready to power both desktop and upcoming mobile apps.",
    daemon: {
      eyebrow: "Headless Daemon",
      title: "Zero WebView idle overhead",
      description:
        "tuulik-daemon runs natively as a background service across macOS, Windows, and Linux — maintaining persistent RFC 2177 IMAP IDLE connections, sleep/wake recovery, and native OS notifications without keeping a browser runtime alive.",
      bullets: [
        "Closing the desktop window destroys the WebView and frees GUI memory",
        "Tri-platform autostart & tray adapters (launchd, systemd --user, Windows Run)",
        "Incremental UIDVALIDITY & modseq sync checkpoints in local SQLite",
      ],
      specs: [
        { label: "Storage", value: "SQLite + FTS5 (10 tables)" },
        { label: "Daemon IPC", value: "Local Unix Socket / Named Pipe" },
        { label: "Mail Sync", value: "IMAP IDLE + Bounded Backfill" },
      ],
    },
    aiPipeline: {
      eyebrow: "Hybrid AI & Distillation",
      title: "Gets faster and cheaper every week you use it",
      description:
        "Incoming mail passes through deterministic rules before touching any model. Corrections you make are distilled into local L0 rules so repetitive newsletters and OTPs cost zero tokens.",
      bullets: [
        "L0 deterministic rules run locally in microseconds with zero network calls",
        "L1 local ONNX decision model (Laya) runs in-process with zero Python",
        "Optional L2 generative slot supports OpenAI-compatible APIs or local CLI tools",
      ],
      stages: [
        {
          code: "L0",
          name: "Local Rules",
          detail: "Distilled sender & header rules",
          cost: "0 tokens",
        },
        {
          code: "L1",
          name: "Laya ONNX",
          detail: "In-process fast triage classifier",
          cost: "On-device",
        },
        {
          code: "L2",
          name: "Generative",
          detail: "Summaries & draft replies on demand",
          cost: "User-configured",
        },
      ],
    },
    providers: {
      eyebrow: "Protocol Craft",
      title: "Global OAuth2 & China mail quirks handled natively",
      description:
        "Purpose-built protocol adapters handle Google and Microsoft OAuth2 PKCE alongside regional IMAP requirements without hacks or cloud proxies.",
      bullets: [
        "Direct Gmail & Outlook OAuth2 PKCE browser login with local loopback callback",
        "NetEase 163/126 RFC 2971 IMAP ID handshake & QQ Modified UTF-7 + concurrency cap",
        "Supports iCloud, Fastmail, Alimail, DingTalk, Feishu, Sina, and custom TLS servers",
      ],
      list: [
        { name: "Gmail / Workspace", auth: "OAuth2 PKCE + App Password", note: "XOAUTH2 · Labels" },
        { name: "Outlook / M365", auth: "OAuth2 PKCE + App Password", note: "Office365 IMAP" },
        { name: "NetEase 163 / 126", auth: "RFC 2971 + Auth Code", note: "Auto IMAP ID" },
        { name: "QQ / Foxmail", auth: "Modified UTF-7 + Auth Code", note: "Concurrency cap" },
        { name: "iCloud / Fastmail", auth: "App-Specific Password", note: "Standard TLS" },
        { name: "Enterprise IMAP", auth: "Alimail · Feishu · Custom", note: "StartTLS / SSL" },
      ],
    },
    platforms: {
      eyebrow: "Platform Roadmap",
      title: "Desktop today. Mobile on the same Rust core.",
      description:
        "Tuulik's three core crates (tuulik-core, tuulik-mail, tuulik-ai) have zero desktop GUI or Tauri dependencies, making mobile expansion straightforward without rewriting mail or security logic.",
      desktop: {
        badge: "Available Now",
        title: "Desktop (macOS · Windows · Linux)",
        summary:
          "Native Tauri v2 desktop app paired with headless tuulik-daemon, OS Keychain integration, and local FTS5 full-text search.",
        targets: [
          "macOS Apple Silicon & Intel (.dmg / .zip)",
          "Windows x64 & ARM64 (.exe / .msi)",
          "Linux x64 & ARM64 (.AppImage / .deb / .rpm)",
        ],
      },
      mobile: {
        badge: "In Roadmap",
        title: "Mobile (iOS & Android)",
        summary:
          "Planned Flutter mobile client powered directly by the same 100% cross-platform Rust core crates via FFI — keeping credentials and mail local on device.",
        targets: [
          "Shared tuulik-core / tuulik-mail / tuulik-ai Rust crates",
          "iOS Keychain & Android Keystore adapters",
          "Local-first sync with zero Tuulik relay server",
        ],
      },
    },
  },
  safety: {
    eyebrow: "Privacy & Security",
    title: "Your mailbox never touches a Tuulik cloud server.",
    subtitle:
      "Every credential, index, and message cache stays inside your own device. Destructive operations and AI agent tools fail closed behind human review.",
    privacyLinkLabel: "Read full Privacy Policy & Google Limited Use disclosure →",
    termsLinkLabel: "Read Terms of Service →",
    items: [
      {
        code: "Keychain",
        title: "Single-Root OS Keychain Vault",
        detail:
          "LazyCredentialStore writes only a single 32-byte root secret to your OS Keychain. Per-account OAuth tokens and passwords are encrypted with AES-256-GCM + HMAC-SHA256 subkeys and zeroized on drop.",
      },
      {
        code: "Direct TLS",
        title: "Zero Cloud Relay or Telemetry",
        detail:
          "Tuulik connects directly from your device to your email provider over TLS. There is no Tuulik backend server storing your emails, tokens, or usage analytics.",
      },
      {
        code: "Human Gate",
        title: "Mark-and-Review Cleanup",
        detail:
          "AI cleanup proposals enter an approval queue with sender protection and preview windows. Permanent expunge requires explicit confirmation and OS authentication.",
      },
    ],
    mcp: {
      eyebrow: "Built-in MCP Server",
      title: "Three-tier agent permissions (L1 → L3)",
      description:
        "Expose local mailbox search and triage safely to AI coding agents over stdio JSON-RPC 2.0, with strict read-only mode and batched approvals.",
      tiers: [
        {
          level: "L1",
          badge: "Read-Only",
          title: "Search, summarize & inspect",
          summary:
            "Always safe. Agents can query FTS5 search, list folders, and read thread summaries without ever modifying your mailbox or seeing credentials.",
          tools: ["search_messages", "list_accounts", "get_thread_summary"],
          sampleJson: `{\n  "tool": "search_messages",\n  "tier": "L1_READ_ONLY",\n  "args": { "query": "invoice 2026", "limit": 10 }\n}`,
        },
        {
          level: "L2",
          badge: "Reversible & Audited",
          title: "Classify & organize",
          summary:
            "Disabled automatically under --read-only. Every label, archive, or triage adjustment is logged to the local audit trail.",
          tools: ["classify_message", "archive_messages", "create_draft"],
          sampleJson: `{\n  "tool": "classify_message",\n  "tier": "L2_REVERSIBLE",\n  "args": { "messageId": "msg_94a2", "tier": "digest" }\n}`,
        },
        {
          level: "L3",
          badge: "Fail-Closed Approval",
          title: "High-risk & destructive actions",
          summary:
            "Never executes silently. Sending mail or permanent deletion queues into pending_batch_review and waits for human approval + OS auth.",
          tools: ["queue_cleanup_batch", "send_approved_reply"],
          sampleJson: `{\n  "tool": "queue_cleanup_batch",\n  "tier": "L3_PENDING_APPROVAL",\n  "status": "awaiting_os_auth"\n}`,
        },
      ],
    },
  },
  installBand: {
    eyebrow: "Get Started",
    title: "Calm your inbox on Desktop today.",
    subtitle:
      "Open-source under GPL-3.0. Download the latest release for macOS, Windows, or Linux — verified with SHA-256 checksums.",
    downloadPageBtn: "Download Desktop App",
    changelogBtn: "View Changelog",
    privacyBtn: "Privacy Policy",
  },
  downloadPage: {
    eyebrow: "Desktop Releases",
    title: "Download Tuulik",
    subtitle:
      "Native desktop builds for macOS, Windows, and Linux. Mobile builds (iOS & Android) are planned on the same Rust core.",
    channelStable: "Stable",
    channelBeta: "Beta Preview",
    publishedLabel: "Published",
    recommendedBadge: "Recommended for your device",
    detectedLabel: "Detected",
    downloadBtn: "Download",
    otherFormatsLabel: "Other formats for this architecture",
    allPlatformsToggleShow: "Show all platforms & architectures",
    allPlatformsToggleHide: "Hide full platform matrix",
    verifyTitle: "Verify your download",
    verifyBody:
      "Every Tuulik release publishes per-asset `.sha256` files and a combined `SHA256SUMS` manifest on GitHub Releases.",
    checksumBtn: "Download SHA256SUMS",
    releaseNotesBtn: "GitHub Release",
    noArtifacts: "No installers published for this channel yet.",
    mobileRoadmapTitle: "Mobile Apps (iOS & Android)",
    mobileRoadmapBadge: "Planned · Shared Rust Core",
    mobileRoadmapBody:
      "Tuulik currently ships for Desktop only. Its core crates (tuulik-core, tuulik-mail, tuulik-ai) are 100% cross-platform Rust with zero desktop GUI dependencies, prepared for upcoming Flutter iOS and Android releases.",
    mobileTargets: [
      "iOS (iPhone & iPad) — Planned via Flutter + Rust FFI",
      "Android — Planned via Flutter + Rust FFI",
    ],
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
  },
  changelogPage: {
    eyebrow: "Release History",
    title: "Changelog",
    subtitle: "Desktop releases, protocol fixes, and core milestones synced from GitHub.",
    liveSyncedBadge: "Live from GitHub Releases",
    bundledBadge: "Snapshot bundled at build",
    prereleaseBadge: "Beta",
    stableBadge: "Stable",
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
      "How the Tuulik desktop email client accesses, uses, stores, retains, and deletes your email and Google Account data on your local device.",
    effectiveDate: "Last updated: December 10, 2026",
    limitedUseBadge: "Google API Services User Data Policy (Limited Use) Compliant",
    tocTitle: "Contents",
    sections: [
      {
        id: "overview",
        heading: "1. Overview, Application Identity & Local-First Architecture",
        paragraphs: [
          "This Privacy Policy applies to the Tuulik desktop email client and its official website at https://tuulik.jsonlee12138.com/, developed and maintained by JsonLee12138 (contact: lijunsong2@gmail.com). Tuulik is publicly downloadable desktop software for macOS, Windows, and Linux (mobile apps for iOS and Android are planned for future release) with no website login required to browse product information, documentation, downloads, Privacy Policy, or Terms of Service (https://tuulik.jsonlee12138.com/terms/).",
          "Tuulik operates directly on your local computer and connects straight to your email providers over encrypted TLS/SSL connections. Tuulik does not run any cloud email proxy, telemetry collector, advertising tracker, or remote database containing your emails or OAuth credentials.",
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
          "Data NOT collected: Tuulik does not request access to Google Contacts, Google Calendar, Google Drive, Google Photos, browser history, device contacts, or background usage analytics.",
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
        heading: "5. Data Sharing, Third Parties & Optional AI Providers",
        paragraphs: [
          "Tuulik never sells, rents, discloses, or transfers your email content or Google user data to advertisers, data brokers, analytics vendors, or third parties.",
          "Default on-device triage (L0 deterministic rules and optional local Laya ONNX classifier) executes completely offline on your hardware. Only if you explicitly configure an external generative AI API endpoint or local CLI inside Tuulik Settings and manually invoke summarization or draft assistance is the specific selected message sent directly from your device to your chosen endpoint. Tuulik never transmits Google user data to developer servers and never uses Google user data to train AI/ML models.",
        ],
      },
      {
        id: "limited-use",
        heading: "6. Google API Services User Data Policy (Limited Use)",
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
        heading: "7. Data Retention, Deletion & Revoking Access",
        paragraphs: [
          "Retention Schedule: Because Tuulik stores all synchronized messages and tokens strictly on your local computer and operates no remote storage servers, Tuulik retains zero copies of your Google user data on developer infrastructure. Local cached data remains on your device only until you remove the account or uninstall/delete the local application database.",
          "You can delete your data or revoke access at any time using any of the following steps:",
        ],
        bullets: [
          "In-app Account Deletion: Removing a Gmail account in Tuulik Settings immediately purges its encrypted OAuth tokens and deletes its synced messages and FTS5 index entries from local SQLite storage.",
          "Manual Wipe: Deleting Tuulik's local application data folder permanently removes all cached messages and encrypted credential files from your machine.",
          "Google OAuth Revocation: You may revoke Tuulik's access to your Google Account at any time via your Google Account Permissions page (https://myaccount.google.com/permissions). You may also email lijunsong2@gmail.com for assistance with data removal questions.",
        ],
        link: {
          label: "Manage Google Account Permissions",
          href: "https://myaccount.google.com/permissions",
        },
      },
      {
        id: "scope-contact",
        heading: "8. Platform Scope, Policy Updates & Contact",
        paragraphs: [
          "Tuulik currently supports Desktop platforms (macOS, Windows, and Linux). Upcoming Mobile releases (iOS and Android) will use the same local-first encrypted architecture and remain governed by this Privacy Policy. Material changes to this policy will be posted on https://tuulik.jsonlee12138.com/privacy/ with an updated revision date.",
          "If you have any questions about this Privacy Policy, Google API data handling, or your privacy rights, contact the developer JsonLee12138 directly at lijunsong2@gmail.com.",
        ],
        link: {
          label: "Contact lijunsong2@gmail.com",
          href: "mailto:lijunsong2@gmail.com",
        },
      },
    ],
  },
  termsPage: {
    eyebrow: "Legal",
    title: "Terms of Service",
    subtitle: "Terms governing your use of the Tuulik desktop application and website.",
    effectiveDate: "Last updated: December 9, 2026",
    sections: [
      {
        id: "license",
        heading: "1. Open-Source License",
        paragraphs: [
          "The Tuulik desktop application and Rust core are open-source software licensed under the GNU General Public License v3.0 (GPL-3.0-only). You may inspect, compile, modify, and redistribute the source code in accordance with the terms of the GPL-3.0 license.",
        ],
      },
      {
        id: "user-responsibility",
        heading: "2. Local Operation & User Responsibility",
        paragraphs: [
          "Tuulik operates locally on your computer and connects directly to third-party email providers (such as Gmail, Outlook, iCloud, NetEase, and QQ Mail) and optional AI providers configured by you.",
          "You are responsible for maintaining the security of your device, complying with the acceptable use terms of your email providers, and reviewing any destructive actions (such as permanent deletion or sending messages) before confirming them.",
        ],
      },
      {
        id: "beta-disclaimer",
        heading: "3. Pre-Release & Warranty Disclaimer",
        paragraphs: [
          'Tuulik is provided "as is" without warranty of any kind, express or implied, including merchantability or fitness for a particular purpose. Early beta releases may evolve rapidly; always back up critical correspondence on your mail provider.',
        ],
      },
      {
        id: "contact",
        heading: "4. Contact",
        paragraphs: [
          "Questions regarding these Terms of Service or the Tuulik project may be directed to lijunsong2@gmail.com or via GitHub Issues at https://github.com/JsonLee12138/Tuulik/issues.",
        ],
      },
    ],
  },
  footer: {
    logoAlt: "Tuulik mark",
    etymologyTitle: "Tuulik · 风铃",
    etymologyBody:
      "Named after the Estonian word for windmill / wind chime — email notifications that ring crisply only when it matters, leaving the rest in calm silence.",
    groups: {
      product: "Product",
      legal: "Privacy & Legal",
      community: "Open Source",
    },
    links: {
      download: "Download Desktop",
      changelog: "Changelog",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      github: "Tuulik App Repo",
      siteRepo: "Website Repo",
      releases: "Releases",
      issues: "Issues",
      email: "lijunsong2@gmail.com",
    },
    license: "Open-source under GPL-3.0 · Built in Rust & Tauri · Desktop now, Mobile next",
  },
};
