import type { PlanKey } from "../pricing-data";

export interface PricingComparisonRow {
  feature: string;
  freeValue: string;
  proValue: string;
}

export interface PricingFaqItem {
  question: string;
  answer: string;
}

export interface PricingCopy {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    badges: string[];
  };
  currencySelector: {
    autoRegionHint: string;
    paddleHint: string;
    alipayHint: string;
    taxExclusiveBadge: string;
    taxFinalBadge: string;
  };
  freeCard: {
    badge: string;
    title: string;
    cadence: string;
    description: string;
    highlights: string[];
    cta: string;
  };
  proSection: {
    badge: string;
    title: string;
    subtitle: string;
    recommendedTag: string;
    subscriptionTag: string;
    oneTimeTag: string;
    billingCycleLabels: {
      subscription: string;
      oneTime: string;
    };
    savePrefix: string;
    perMonthSuffix: string;
    planLabels: Record<PlanKey, string>;
    planNotes: Record<PlanKey, string>;
    cancelAnytimeNote: string;
    noAutoRenewNote: string;
    taxNoteExclusive: string;
    taxNoteInclusive: string;
    ctaLabel: string;
    ctaSubnote: string;
    deliveryTitle: string;
    deliverySteps: string[];
  };
  comparison: {
    heading: string;
    featureCol: string;
    freeCol: string;
    proCol: string;
    rows: PricingComparisonRow[];
  };
  morBox: {
    eyebrow: string;
    title: string;
    body: string;
    linksLabel: {
      terms: string;
      privacy: string;
      refund: string;
      paddleTerms: string;
    };
  };
  fup: {
    eyebrow: string;
    title: string;
    body: string;
    zones: Array<{
      label: string;
      title: string;
      detail: string;
    }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: PricingFaqItem[];
  };
}
