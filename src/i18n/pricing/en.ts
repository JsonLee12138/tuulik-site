import type { PricingCopy } from "./types";

export const enPricing: PricingCopy = {
  meta: {
    title: "Pricing — Tuulik & Optional Tuulik Cloud AI",
    description:
      "The Tuulik desktop email client, local AI, BYOK, and MCP server stay free under GPL-3.0-only. Optional Tuulik Cloud AI starts at $4.99/month plus applicable tax (cancel anytime, 14-day refund).",
  },
  hero: {
    eyebrow: "Honest Pricing · Open Source Core",
    titleLine1: "The app is $0 forever.",
    titleLine2: "Pay only for hosted convenience.",
    subtitle:
      "Old AI email apps made sense when models were expensive and scarce: you handed over your whole inbox and paid a steep monthly bill. There is a simple trade here now. Execution got cheap; your judgment is the bottleneck. Keep the desktop app, local AI, and your own API keys for $0. Pay for Tuulik Cloud AI only when you would rather not babysit keys or local weights.",
    badges: [
      "Plus applicable tax",
      "Cancel anytime",
      "14-day refund policy",
      "Invoices via Paddle.com",
    ],
  },
  currencySelector: {
    autoRegionHint: "Pricing adapts automatically to your region.",
    paddleHint:
      "Prices exclude local taxes. Applicable VAT, Sales Tax, or JCT is calculated and added at checkout by Paddle.com (Merchant of Record).",
    alipayHint: "",
    taxExclusiveBadge: "Plus applicable tax",
    taxFinalBadge: "Final price",
  },
  freeCard: {
    badge: "Free · GPL-3.0-only",
    title: "Open Source Desktop",
    cadence: "Forever · No account required",
    description:
      "Everything you need to connect Gmail, Outlook, iCloud, and any IMAP inbox — while keeping the mail store, keys, and final call on your own machine.",
    highlights: [
      "Full desktop client for macOS, Windows & Linux",
      "Direct IMAP/SMTP for Gmail, Outlook, iCloud, Fastmail, Yahoo, Naver & more",
      "Local SQLite + FTS5 offline full-text search",
      "AES-256-GCM encryption backed by your OS Keychain",
      "L0 rules, built-in local AI (Laya / Qwen via llama-server) & BYOK API keys",
      "Human approval cards & local stdio MCP server",
    ],
    cta: "Download Tuulik Free",
  },
  proSection: {
    badge: "Optional Add-On · Hosted AI",
    title: "Tuulik Cloud AI",
    subtitle:
      "Hosted model routing for triage, cross-language summaries, inline translation, and reply drafts. It exists for one reason: saving you from juggling API keys and local model downloads.",
    recommendedTag: "Best value",
    subscriptionTag: "Auto-renewing subscription",
    oneTimeTag: "One-time pass",
    billingCycleLabels: {
      subscription: "Auto-renews · Cancel anytime",
      oneTime: "Fixed term · No auto-renewal",
    },
    savePrefix: "Save",
    perMonthSuffix: "/mo",
    planLabels: {
      monthly: "Monthly",
      yearly: "Yearly",
      pass_30: "30-Day Pass",
      pass_90: "90-Day Pass",
      pass_365: "365-Day Pass",
    },
    planNotes: {
      monthly: "Month-to-month hosted AI with automatic renewal.",
      yearly: "Best rate for daily triage, summaries, and reply drafts.",
      pass_30: "30 days of hosted AI access without automatic renewal.",
      pass_90: "90 days of hosted AI access with a multi-month discount.",
      pass_365: "365 days of hosted AI access at the lowest monthly rate.",
    },
    cancelAnytimeNote:
      "Subscriptions renew automatically until cancelled. Cancel anytime from your Paddle receipt / Customer Portal or by emailing lijunsong2@gmail.com.",
    noAutoRenewNote:
      "Fixed-duration access does not renew automatically. Local features and BYOK continue working after expiry.",
    taxNoteExclusive:
      "Listed prices exclude local tax; applicable VAT, Sales Tax, or JCT is added at checkout by Paddle.com.",
    taxNoteInclusive: "Final amount paid at checkout with no extra tax added.",
    ctaLabel: "Download & Activate in Tuulik",
    ctaSubnote:
      "Install Tuulik → Settings › AI › Tuulik Cloud to subscribe via Paddle.com or redeem an activation code.",
    deliveryTitle: "How activation works",
    deliverySteps: [
      "Download and install Tuulik on macOS, Windows, or Linux.",
      "Open Settings › AI › Tuulik Cloud inside the desktop app.",
      "Complete checkout through Paddle.com (tax calculated at checkout, compliant invoice included) to activate immediately.",
    ],
  },
  comparison: {
    heading: "What stays free vs. what hosted AI adds",
    featureCol: "Capability",
    freeCol: "Free / Open Source ($0)",
    proCol: "Tuulik Cloud AI",
    rows: [
      {
        feature: "Desktop client (macOS, Windows, Linux)",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Gmail, Outlook, iCloud, Fastmail & IMAP sync",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Local SQLite + FTS5 offline search & OS Keychain",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "L0 deterministic rules & human approval cards",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Built-in local AI (Laya / Qwen via llama-server)",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Bring your own API key (BYOK)",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Local stdio MCP server for AI agents",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Zero-config hosted triage, summary & translation",
        freeValue: "Not required",
        proValue: "Managed cloud routing",
      },
      {
        feature: "Model hosting & API key maintenance",
        freeValue: "You manage",
        proValue: "Managed by Tuulik",
      },
      {
        feature: "Tax invoice & customer billing portal",
        freeValue: "—",
        proValue: "Included via Paddle.com",
      },
    ],
  },
  morBox: {
    eyebrow: "Merchant of Record · Tax-Exclusive",
    title: "Checkout, tax calculation, and invoices are handled by Paddle.com.",
    body: "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. Listed USD, EUR, GBP, JPY, and KRW prices exclude applicable local tax; VAT, Sales Tax, or JCT is calculated and added at checkout where required.",
    linksLabel: {
      terms: "Terms of Service",
      privacy: "Privacy Policy",
      refund: "Refund Policy (14 days)",
      paddleTerms: "Paddle Buyer Terms",
    },
  },
  fup: {
    eyebrow: 'No "Unlimited AI" White Lies',
    title: "Three honest usage states, zero surprise bills",
    body: 'Hosted inference costs real money. Plenty of apps quietly say "unlimited" and throttle you in the dark when your bill spikes. We would rather publish the exact three states inside Settings so you always know what is happening.',
    zones: [
      {
        label: "NORMAL",
        title: "Full hosted routing",
        detail:
          "Default capacity sized for everyday inbox triage, cross-language summaries, translations, and reply drafts.",
      },
      {
        label: "LIGHT MODE",
        title: "Graceful step-down",
        detail:
          "During unusually heavy bursts, requests switch to lighter models so core workflows keep moving with zero extra charges.",
      },
      {
        label: "LIMIT REACHED",
        title: "Resets next cycle",
        detail:
          "No overage bills ever. Hosted calls pause until reset while local AI, L0 rules, and BYOK keep running.",
      },
    ],
  },
  faq: {
    eyebrow: "Straight Answers",
    title: "Questions worth asking before paying",
    items: [
      {
        question: "Do I have to pay to use Tuulik?",
        answer:
          "No. The desktop app, direct IMAP/SMTP sync, local SQLite + FTS5 search, L0 rules, built-in local AI, BYOK API support, and the local stdio MCP server stay free under GPL-3.0-only.",
      },
      {
        question: "I already have an API key or prefer local models. Should I buy this?",
        answer:
          "Honestly? Probably not. Plug your existing API key in or run local models via llama-server and Laya for $0. Tuulik Cloud AI is strictly for people who would rather pay a few dollars a month than maintain keys and model files.",
      },
      {
        question: "How do I cancel an auto-renewing subscription?",
        answer:
          "Cancel anytime through the Paddle Customer Portal link in your order receipt email, or by emailing lijunsong2@gmail.com. You will not be billed again, and access runs until the end of the current billing period.",
      },
      {
        question: "Why is tax added at checkout, and what is your refund policy?",
        answer:
          "VAT, Sales Tax, and JCT vary widely across countries — from 0% to 25%. Keeping listed prices tax-exclusive lets Paddle.com calculate and add the exact local tax for your billing address at checkout (with a compliant invoice), rather than making lower-tax buyers subsidize higher-tax ones. Every Paddle order carries our 14-day refund policy, aligned with the Paddle Buyer Terms.",
      },
      {
        question: "What happens to my email privacy if I turn on Tuulik Cloud AI?",
        answer:
          "In local mode, email stays on your computer. Only when you enable and trigger Tuulik Cloud AI for a specific summary, translation, or draft is the minimal redacted context for that request sent to the hosted gateway and upstream model — never stored as mail on our servers and never used for AI model training. Tuulik adheres to the Google API Services User Data Policy (Limited Use).",
      },
    ],
  },
};
