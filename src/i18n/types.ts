export type Locale = "en" | "zh" | "ja" | "ko";

export interface LegalFact {
  label: string;
  value: string;
  href?: string;
}

export interface LegalLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface LegalCallout {
  title: string;
  body: string;
  links?: LegalLink[];
}

export interface PrivacySectionCopy {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  link?: {
    label: string;
    href: string;
  };
  links?: LegalLink[];
}

export interface TermsSectionCopy {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: LegalLink[];
}

export interface InstallGuideStep {
  title: string;
  body: string;
  commands?: string[];
}

export interface SiteCopy {
  locale: Locale;
  localeLabel: string;
  localeShortLabel: string;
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
    refundTitle: string;
    refundDescription: string;
    sponsorTitle: string;
    sponsorDescription: string;
    keywords: string;
    ogImageAlt: string;
    applicationSubCategory: string;
    alternateNames: string[];
    featureList: string[];
  };
  nav: {
    logoAlt: string;
    home: string;
    features: string;
    pricing: string;
    safety: string;
    download: string;
    changelog: string;
    privacy: string;
    installCta: string;
    languageLabel: string;
    sponsorLabel: string;
    sponsorTooltip: string;
    themeToDark: string;
    themeToLight: string;
    menu: string;
  };
  hero: {
    headline: string;
    subcopy: string;
  };
  smartDownload: {
    defaultLabel: string;
    forOsLabel: Record<"macos" | "windows" | "linux", string>;
    archLabels: {
      macos: Record<"aarch64" | "x86_64", string>;
      windows: Record<"aarch64" | "x86_64", string>;
      linux: Record<"aarch64" | "x86_64", string>;
    };
    macosNotice: {
      title: string;
      body: string;
      command: string;
      copyLabel: string;
      copiedLabel: string;
      guideLabel: string;
      dismissLabel: string;
    };
  };
  home: {
    titleStrip: {
      otherPlatforms: string;
    };
    demo: {
      windowTitle: string;
      sampleBadge: string;
      restartTour: string;
      desktopOnlyNote: string;
      posterAlt: string;
    };
    providers: {
      title: string;
      subtitle: string;
      moreNote: string;
      items: Array<{ id: string; label: string }>;
    };
    features: {
      title: string;
      subtitle: string;
      interactiveBadge: string;
      pillars: {
        triage: {
          index: string;
          title: string;
          body: string;
          allTab: string;
          labels: Record<"instant" | "digest" | "silent", string>;
          messages: Array<{
            tier: "instant" | "digest" | "silent";
            from: string;
            subject: string;
            time: string;
            verdict: string;
          }>;
          learnPrompt: string;
          learnSender: string;
          learnDefaultTier: "instant" | "digest" | "silent";
          learnedTemplate: string;
        };
        language: {
          index: string;
          title: string;
          body: string;
          tabs: {
            original: string;
            translated: string;
            reply: string;
          };
          sender: string;
          senderEmail: string;
          time: string;
          originalLangBadge: string;
          originalSubject: string;
          originalBody: string;
          translatedLangBadge: string;
          translatedSubject: string;
          translatedBody: string;
          summaryTitle: string;
          summaryBullets: string[];
          replyBadge: string;
          replyToLabel: string;
          replyDraft: string;
          replySendNote: string;
        };
        approval: {
          index: string;
          title: string;
          body: string;
          batches: Array<{
            id: string;
            label: string;
            sender: string;
            count: number;
          }>;
          protectedSender: string;
          protectedBadge: string;
          actionTemplate: string;
          emptyAction: string;
          confirmedTitle: string;
          confirmedNote: string;
          assistantPrompt: string;
          pendingTitle: string;
          pendingBadge: string;
          confirmBtn: string;
          rejectBtn: string;
          approvedMsg: string;
          rejectedMsg: string;
          resetBtn: string;
        };
        privacy: {
          index: string;
          title: string;
          body: string;
          deviceLabel: string;
          deviceSub: string;
          badge: string;
          providers: Array<{ id: string; label: string }>;
          tiers: {
            freeTitle: string;
            freeBadge: string;
            freeBody: string;
            managedTitle: string;
            managedBadge: string;
            managedBody: string;
            managedLinkLabel: string;
          };
        };
      };
    };
    install: {
      title: string;
      subtitle: string;
      cliHint: string;
      cliLinkLabel: string;
      commandLabel: string;
      tabs: {
        unix: string;
        windows: string;
      };
      detectedTag: string;
      copy: string;
      copied: string;
      allPackages: string;
    };
    founderNote: {
      eyebrow: string;
      title: string;
      paragraphs: string[];
      signature: string;
    };
    faq: {
      title: string;
      items: Array<{
        q: string;
        a: string;
        link?: {
          label: string;
          href: string;
        };
      }>;
    };
  };
  sponsorPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    whatItFundsTitle: string;
    whatItFunds: Array<{ title: string; body: string }>;
    freeWaysTitle: string;
    freeWays: Array<{ label: string; href: string }>;
    separationTitle: string;
    separationBody: string;
    pricingRedirectLabel: string;
    pricingRedirectCta: string;
    channelsTitle: string;
    kofiTitle: string;
    kofiBody: string;
    kofiCta: string;
    kofiCaption: string;
    wechatTitle: string;
    wechatBody: string;
    wechatAlt: string;
    wechatCaption: string;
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
    cliToggleLabel: string;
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
    guide: {
      title: string;
      copyCommand: string;
      copiedCommand: string;
      os: Record<"macos" | "windows" | "linux", InstallGuideStep[]>;
    };
  };
  changelogPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveSyncedBadge: string;
    bundledBadge: string;
    prereleaseBadge: string;
    stableBadge: string;
    filterStable: string;
    filterAll: string;
    filterBeta: string;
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
    facts: LegalFact[];
    overview: {
      title: string;
      items: Array<{
        title: string;
        body: string;
      }>;
    };
    sections: PrivacySectionCopy[];
    relatedLinksHeading: string;
  };
  termsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    effectiveDate: string;
    tocTitle: string;
    facts: LegalFact[];
    callout: LegalCallout;
    sections: TermsSectionCopy[];
    relatedLinksHeading: string;
  };
  refundPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    effectiveDate: string;
    tocTitle: string;
    facts: LegalFact[];
    callout: LegalCallout;
    sections: TermsSectionCopy[];
    relatedLinksHeading: string;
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
      features: string;
      pricing: string;
      download: string;
      changelog: string;
      privacy: string;
      terms: string;
      refund: string;
      sponsor: string;
      github: string;
      releases: string;
      issues: string;
      email: string;
    };
    morNotice: string;
    license: string;
    copyright: string;
  };
}
