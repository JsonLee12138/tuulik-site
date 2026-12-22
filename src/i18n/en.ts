import type { SiteCopy } from "./types";

export const en: SiteCopy = {
  locale: "en",
  localeLabel: "EN",
  htmlLang: "en",
  meta: {
    homeTitle: "Tuulik — Email that only rings when it matters",
    homeDescription:
      "Free, open-source desktop email client for Gmail, Outlook, iCloud, QQ Mail, NetEase 163, and IMAP mailboxes on macOS, Windows, and Linux. Important mail rings right away, the rest is sorted quietly on your computer.",
    downloadTitle: "Download Tuulik — Desktop Builds for macOS, Windows & Linux",
    downloadDescription:
      "Download Tuulik desktop installers for macOS (Apple Silicon & Intel), Windows, and Linux with SHA-256 checksums. Mobile apps for iOS & Android are planned.",
    changelogTitle: "Changelog — Tuulik Release Notes",
    changelogDescription: "Release history and desktop updates for Tuulik, synced from GitHub.",
    privacyTitle: "Privacy Policy — Tuulik",
    privacyDescription:
      "Tuulik Privacy Policy and Google API Services User Data Policy (Limited Use) disclosure. Local-first storage, OS Keychain encryption, and zero cloud relay.",
    termsTitle: "Terms of Service — Tuulik",
    termsDescription:
      "Terms of Service and open-source GPL-3.0 licensing terms for the Tuulik desktop email client.",
    keywords:
      "Tuulik, tuulik, Gmail desktop client, free email client, privacy email client, IMAP client for Mac, Windows email client, Linux email client, Outlook desktop client, open source email client",
    ogImageAlt: "Tuulik — Email that only rings when it matters",
    applicationSubCategory: "Email & Productivity Client",
    alternateNames: ["tuulik", "Tuulik Mail", "风铃"],
    featureList: [
      "Three-tier notifications: Instant alerts, calm Digest summaries, and Silent filing",
      "Connects Gmail, Outlook, iCloud, Fastmail, and any IMAP inbox in one place",
      "Learns from your sorting locally on your computer",
      "Preview-first bulk cleanup with whitelisted sender protection",
      "Local-only mail storage and system-keychain credential protection",
    ],
  },
  nav: {
    logoAlt: "Tuulik logo",
    home: "Home",
    features: "Features",
    safety: "Privacy & Security",
    download: "Download",
    changelog: "Changelog",
    privacy: "Privacy",
    support: "Support",
    installCta: "Download",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    menu: "Toggle navigation menu",
  },
  hero: {
    headline: "Email that only rings when it matters.",
    subcopy:
      "Tuulik is a free, open-source desktop email client for Gmail and IMAP mailboxes. Important mail rings right away, the rest is sorted quietly — and your mail and sign-in credentials stay on your computer.",
    privacyCta: "Privacy Policy",
    termsCta: "Terms of Service",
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
  },
  home: {
    titleStrip: {
      otherPlatforms: "Other platforms",
    },
    demo: {
      windowTitle: "Tuulik",
      sampleBadge: "Interactive demo · sample data",
      restartTour: "Restart tour",
      desktopOnlyNote: "Open on a computer to try it live",
      posterAlt:
        "Tuulik desktop app showing connected mailboxes on the left, sorted message list in the center, and email reading pane on the right",
    },
    providers: {
      title: "Works with the inboxes you already use",
      subtitle: "Connect straight to your mail servers in one quiet app",
      pauseLabel: "Pause orbit animation",
      playLabel: "Resume orbit animation",
      items: [
        { id: "gmail", label: "Gmail" },
        { id: "outlook", label: "Outlook" },
        { id: "icloud", label: "iCloud" },
        { id: "qq", label: "QQ Mail" },
        { id: "netease_163", label: "NetEase 163 / 126" },
        { id: "feishu", label: "Feishu" },
        { id: "alimail_qiye", label: "Alimail" },
        { id: "fastmail", label: "Fastmail" },
        { id: "sina", label: "Sina" },
        { id: "mail_139", label: "139 Mail" },
        { id: "custom", label: "Any IMAP mailbox" },
      ],
    },
    features: {
      title: "Quiet by default. Never miss what matters.",
      interactiveBadge: "Interactive preview",
      items: [
        {
          key: "tiers",
          title: "Only important mail rings",
          body: "Codes, security alerts and key contacts ring instantly. Work updates wait in a Digest. Promotions and newsletters are filed away silently.",
        },
        {
          key: "learns",
          title: "Gets smarter as you use it",
          body: "Move a message to another tier once and Tuulik remembers, filing similar mail for you next time — all on your computer.",
        },
        {
          key: "cleanup",
          title: "Clear out the clutter in one go",
          body: "Filter old promotions and notifications by sender or type, preview before anything is removed, and keep whitelisted senders protected.",
        },
        {
          key: "local",
          title: "Your mail stays on your computer",
          body: "Tuulik connects straight to your mail provider — no relay servers. Sign-in credentials are encrypted on your machine and protected by your system keychain.",
        },
        {
          key: "assistant",
          title: "Built-in AI assistant with A2UI cards — you stay in charge",
          body: "The floating dock reads your active email or full reply thread to summarize, translate, draft replies, and propose rules. Any archive or delete waits for your approval card.",
        },
      ],
      showcase: {
        tiers: {
          allTab: "All",
          labels: {
            instant: "Instant",
            digest: "Digest",
            silent: "Silent",
          },
          messages: [
            {
              tier: "instant",
              from: "Alice Chen",
              subject: "Re: Q1 Desktop Release Checklist",
              time: "2m ago",
              verdict: "Ring right away",
            },
            {
              tier: "instant",
              from: "Security Alert",
              subject: "Your sign-in verification code: 849216",
              time: "5m ago",
              verdict: "Ring right away",
            },
            {
              tier: "digest",
              from: "Linear",
              subject: "4 issues moved to Ready for Review",
              time: "28m ago",
              verdict: "18:00 Digest",
            },
            {
              tier: "digest",
              from: "Cloudflare Billing",
              subject: "Monthly statement #CF-2026-12",
              time: "1h ago",
              verdict: "18:00 Digest",
            },
            {
              tier: "silent",
              from: "Weekend Newsletter",
              subject: "Issue #590 — Weekly roundup & partner offers",
              time: "3h ago",
              verdict: "Filed silently",
            },
          ],
        },
        learns: {
          from: "Cloud Billing Notice",
          senderEmail: "billing@cloud.example",
          subject: "Monthly statement & partner offers",
          promptLabel: "Pick how future messages from this sender should notify you",
          defaultTier: "silent",
          learnedTemplate: "Remembered · Future mail from {sender} goes straight to {tier}",
        },
        cleanup: {
          batches: [
            {
              id: "promos",
              label: "Promotions & sales",
              sender: "store-news@deals.example",
              count: 128,
            },
            {
              id: "digests",
              label: "Expired event notices",
              sender: "events@meetup.example",
              count: 43,
            },
          ],
          protectedSender: "Alice Chen · Payroll & Legal",
          protectedBadge: "Whitelisted",
          actionTemplate: "Preview & clean {count}",
          emptyAction: "Select a batch",
          confirmedTitle: "Queued for your final confirmation",
          confirmedNote:
            "Nothing is deleted until you confirm. Whitelisted senders stay protected.",
          resetBtn: "Reset",
        },
        local: {
          deviceLabel: "Your computer",
          deviceSub: "Local mail store · System keychain",
          badge: "Direct encrypted link · 0 relay servers",
          providers: [
            { id: "gmail", label: "Gmail" },
            { id: "outlook", label: "Outlook" },
            { id: "qq", label: "QQ Mail" },
            { id: "netease_163", label: "NetEase 163" },
          ],
        },
        assistant: {
          prompt: "Summarize this week's unread invoices and translate the attached notes",
          readResultTitle: "Summarized 3 unread invoices ($418 total) with inline translation",
          readResultBadge: "A2UI summary · Read-only",
          pendingTitle: "Archive 14 promotional messages",
          pendingBadge: "Action card · Needs approval",
          confirmBtn: "Confirm",
          rejectBtn: "Decline",
          approvedMsg: "Confirmed — 14 promotional messages archived.",
          rejectedMsg: "Declined — your mailbox was left untouched.",
          resetBtn: "Try again",
        },
      },
    },
    install: {
      title: "Download Tuulik",
      subtitle: "Free · Open source · For macOS, Windows & Linux",
      commandLabel: "Or install with one command (automatically picks the build for your computer)",
      tabs: {
        unix: "macOS · Linux",
        windows: "Windows",
      },
      detectedTag: "This device",
      copy: "Copy",
      copied: "Copied",
      allPackages: "All installers & install guide",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "Is Tuulik free?",
          a: "Yes. Tuulik is completely free and open source under GPL-3.0, with source code published on GitHub. There are no subscriptions or in-app purchases.",
        },
        {
          q: "Which email providers are supported?",
          a: "Gmail / Google Workspace, Outlook / Microsoft 365, iCloud, Fastmail, QQ Mail, NetEase 163 / 126, Alimail, DingTalk & Feishu Mail, Sina, 139 Mail, and any standard IMAP mailbox.",
        },
        {
          q: "Which operating systems are supported?",
          a: "macOS (Apple Silicon & Intel), Windows (x64 & ARM64), and Linux (x64 & ARM64, with .deb, .rpm, and AppImage). Mobile apps are planned.",
        },
        {
          q: "Where is my email stored?",
          a: "Only on your own computer. Tuulik connects straight to your email provider with no relay server; sign-in credentials are encrypted on your machine and protected by your system keychain.",
        },
        {
          q: "What are the Gmail permissions used for?",
          a: "Only to send, receive, sync, search, and organize email on your computer and show your account address. Tuulik never reads your contacts, calendar, or Drive, never uses Google data for ads or AI model training, and never sells or shares it with anyone. Content from a single message is sent directly from your device only if you configure a third-party AI service in Settings and manually ask for a summary or draft. See the Privacy Policy for full details.",
          link: {
            label: "Privacy Policy",
            href: "/privacy/",
          },
        },
        {
          q: "Will it spam me with notifications?",
          a: "No. Only urgent items like verification codes and key contacts ring right away. Everything else goes into a calm Digest or is filed silently, and you can adjust the rules anytime.",
        },
        {
          q: "What if macOS says Tuulik is damaged or from an unidentified developer?",
          a: "The macOS build is not yet notarized by Apple. After dragging Tuulik into Applications, run `xattr -dr com.apple.quarantine /Applications/Tuulik.app` in Terminal once before opening — or use the one-line installer, which avoids this step.",
        },
      ],
    },
  },
  support: {
    eyebrow: "Open Source · GPL-3.0",
    title: "Buy Me a Coffee",
    description:
      "If Tuulik made your inbox a little calmer, consider buying me a coffee — your support keeps the project going.",
    kofiCta: "Buy me a coffee on Ko-fi",
    kofiNote: "One-time tip via Ko-fi · Tuulik stays free and open source.",
    wechatTrigger: "",
    wechatModalTitle: "",
    wechatHint: "",
    wechatAlt: "",
    closeLabel: "Close",
  },
  downloadPage: {
    eyebrow: "Desktop Releases",
    title: "Download Tuulik",
    subtitle:
      "Native desktop installers for macOS, Windows, and Linux. Mobile apps for iOS and Android are planned.",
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
    mobileRoadmapBadge: "Planned",
    mobileRoadmapBody:
      "Tuulik currently ships for Desktop only, with iOS and Android apps planned next using the same local-first design.",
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
            body: "Tuulik is not yet notarized by Apple. Run this command once in Terminal before opening, or use the one-line installer instead (which skips this step).",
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
    subtitle: "Desktop releases, fixes, and improvements synced directly from GitHub.",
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
          title: "Important actions wait for your confirmation",
          body: "Sending, archiving, batch cleanup reviews, and removing account data only run under your explicit command or confirmation — never silently.",
        },
      ],
    },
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
      features: "Features",
      download: "Download Desktop",
      changelog: "Changelog",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      github: "GitHub",
      releases: "Releases",
      issues: "Issues",
      email: "lijunsong2@gmail.com",
    },
    license: "Open-source under GPL-3.0 · Desktop for macOS, Windows & Linux",
    copyright: "© 2026 JsonLee12138 · Tuulik",
  },
};
