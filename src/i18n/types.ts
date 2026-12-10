export type Locale = "en" | "zh";

export interface PrivacySectionCopy {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  link?: {
    label: string;
    href: string;
  };
}

export interface TermsSectionCopy {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SiteCopy {
  locale: Locale;
  localeLabel: string;
  htmlLang: string;
  meta: {
    homeTitle: string;
    homeDescription: string;
    downloadTitle: string;
    downloadDescription: string;
    changelogTitle: string;
    changelogDescription: string;
    privacyTitle: string;
    privacyDescription: string;
    termsTitle: string;
    termsDescription: string;
    demoTitle: string;
    demoDescription: string;
    keywords: string;
    ogImageAlt: string;
    applicationSubCategory: string;
    alternateNames: string[];
    featureList: string[];
  };
  nav: {
    logoAlt: string;
    home: string;
    capabilities: string;
    safety: string;
    download: string;
    changelog: string;
    privacy: string;
    demo: string;
    installCta: string;
    themeToDark: string;
    themeToLight: string;
    menu: string;
  };
  hero: {
    eyebrowPrefix: string;
    eyebrowTech: string;
    headlineLine1: string;
    headlineLine2: string;
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    privacyCta: string;
    termsCta: string;
    platformNote: string;
  };
  sandbox: {
    windowTitle: string;
    daemonBadge: string;
    startTourBtn: string;
    fullscreenBtn: string;
    backToSiteBtn: string;
    tourBannerLabel: string;
    mobileLaunchHint: string;
    queuesLabel: string;
    accountsLabel: string;
    localNote: string;
    verdictLabel: string;
    accounts: Array<{ name: string; protocol: string }>;
    tiers: {
      instant: {
        label: string;
        badge: string;
        ruleLabel: string;
        summary: string;
        messages: Array<{
          from: string;
          account: string;
          subject: string;
          snippet: string;
          body: string;
          tag: string;
          pipeline: string;
          time: string;
        }>;
      };
      digest: {
        label: string;
        badge: string;
        ruleLabel: string;
        summary: string;
        messages: Array<{
          from: string;
          account: string;
          subject: string;
          snippet: string;
          body: string;
          tag: string;
          pipeline: string;
          time: string;
        }>;
      };
      silent: {
        label: string;
        badge: string;
        ruleLabel: string;
        summary: string;
        messages: Array<{
          from: string;
          account: string;
          subject: string;
          snippet: string;
          body: string;
          tag: string;
          pipeline: string;
          time: string;
        }>;
      };
    };
    metrics: Array<{ label: string; value: string }>;
  };
  capabilities: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    daemon: {
      eyebrow: string;
      title: string;
      description: string;
      bullets: string[];
      specs: Array<{ label: string; value: string }>;
    };
    aiPipeline: {
      eyebrow: string;
      title: string;
      description: string;
      bullets: string[];
      stages: Array<{ code: string; name: string; detail: string; cost: string }>;
    };
    providers: {
      eyebrow: string;
      title: string;
      description: string;
      bullets: string[];
      list: Array<{ name: string; auth: string; note: string }>;
    };
    platforms: {
      eyebrow: string;
      title: string;
      description: string;
      desktop: {
        badge: string;
        title: string;
        summary: string;
        targets: string[];
      };
      mobile: {
        badge: string;
        title: string;
        summary: string;
        targets: string[];
      };
    };
  };
  safety: {
    eyebrow: string;
    title: string;
    subtitle: string;
    privacyLinkLabel: string;
    termsLinkLabel: string;
    items: Array<{ code: string; title: string; detail: string }>;
    mcp: {
      eyebrow: string;
      title: string;
      description: string;
      tiers: Array<{
        level: "L1" | "L2" | "L3";
        badge: string;
        title: string;
        summary: string;
        tools: string[];
        sampleJson: string;
      }>;
    };
  };
  installBand: {
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadPageBtn: string;
    changelogBtn: string;
    privacyBtn: string;
  };
  downloadPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    channelStable: string;
    channelBeta: string;
    publishedLabel: string;
    recommendedBadge: string;
    detectedLabel: string;
    downloadBtn: string;
    otherFormatsLabel: string;
    allPlatformsToggleShow: string;
    allPlatformsToggleHide: string;
    verifyTitle: string;
    verifyBody: string;
    checksumBtn: string;
    releaseNotesBtn: string;
    noArtifacts: string;
    mobileRoadmapTitle: string;
    mobileRoadmapBadge: string;
    mobileRoadmapBody: string;
    mobileTargets: string[];
    sourceLabels: Record<"client-hints" | "ua" | "webgl" | "default", string>;
    archLabels: Record<"aarch64" | "x86_64" | "universal", string>;
  };
  changelogPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveSyncedBadge: string;
    bundledBadge: string;
    prereleaseBadge: string;
    stableBadge: string;
    viewOnGithub: string;
    emptyState: string;
    sectionLabels: {
      features: string;
      fixes: string;
      improvements: string;
    };
  };
  privacyPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    effectiveDate: string;
    limitedUseBadge: string;
    tocTitle: string;
    sections: PrivacySectionCopy[];
  };
  termsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    effectiveDate: string;
    sections: TermsSectionCopy[];
  };
  footer: {
    logoAlt: string;
    etymologyTitle: string;
    etymologyBody: string;
    groups: {
      product: string;
      legal: string;
      community: string;
    };
    links: {
      download: string;
      changelog: string;
      privacy: string;
      terms: string;
      github: string;
      siteRepo: string;
      releases: string;
      issues: string;
      email: string;
    };
    license: string;
  };
}
