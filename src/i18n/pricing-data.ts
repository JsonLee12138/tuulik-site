import type { Locale } from "./types";

export type PricingCurrencyCode = "USD" | "EUR" | "GBP" | "JPY" | "KRW" | "CNY";
export type PaymentChannel = "paddle" | "alipay";
export type BillingModel = "subscription" | "one_time_pass";
export type TaxMode = "exclusive" | "inclusive";
export type PlanKey = "monthly" | "yearly" | "pass_30" | "pass_90" | "pass_365";

export interface PricingPlanOption {
  key: PlanKey;
  price: string;
  perMonth?: string;
  savingsPercent?: number;
  featured?: boolean;
}

export interface CurrencyPricingConfig {
  code: PricingCurrencyCode;
  symbol: string;
  channel: PaymentChannel;
  billingModel: BillingModel;
  regionLabel: Record<Locale, string>;
  taxMode: TaxMode;
  plans: readonly PricingPlanOption[];
}

export const PRICING_BY_CURRENCY: Record<PricingCurrencyCode, CurrencyPricingConfig> = {
  USD: {
    code: "USD",
    symbol: "$",
    channel: "paddle",
    billingModel: "subscription",
    regionLabel: {
      en: "US / Global",
      zh: "美国 / 全球默认",
      ja: "米国 / グローバル",
      ko: "미국 / 글로벌",
    },
    taxMode: "exclusive",
    plans: [
      { key: "monthly", price: "$4.99" },
      { key: "yearly", price: "$39.99", perMonth: "$3.33", savingsPercent: 33, featured: true },
    ],
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    channel: "paddle",
    billingModel: "subscription",
    regionLabel: {
      en: "Europe (EUR)",
      zh: "欧洲（欧元区）",
      ja: "欧州（ユーロ圏）",
      ko: "유럽 (유로존)",
    },
    taxMode: "exclusive",
    plans: [
      { key: "monthly", price: "€4.99" },
      { key: "yearly", price: "€39.99", perMonth: "€3.33", savingsPercent: 33, featured: true },
    ],
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    channel: "paddle",
    billingModel: "subscription",
    regionLabel: {
      en: "United Kingdom",
      zh: "英国",
      ja: "英国",
      ko: "영국",
    },
    taxMode: "exclusive",
    plans: [
      { key: "monthly", price: "£3.99" },
      { key: "yearly", price: "£31.99", perMonth: "£2.67", savingsPercent: 33, featured: true },
    ],
  },
  JPY: {
    code: "JPY",
    symbol: "¥",
    channel: "paddle",
    billingModel: "subscription",
    regionLabel: {
      en: "Japan",
      zh: "日本",
      ja: "日本",
      ko: "일본",
    },
    taxMode: "exclusive",
    plans: [
      { key: "monthly", price: "¥680" },
      { key: "yearly", price: "¥5,400", perMonth: "¥450", savingsPercent: 34, featured: true },
    ],
  },
  KRW: {
    code: "KRW",
    symbol: "₩",
    channel: "paddle",
    billingModel: "subscription",
    regionLabel: {
      en: "South Korea",
      zh: "韩国",
      ja: "韓国",
      ko: "대한민국",
    },
    taxMode: "exclusive",
    plans: [
      { key: "monthly", price: "₩6,900" },
      { key: "yearly", price: "₩55,000", perMonth: "₩4,583", savingsPercent: 34, featured: true },
    ],
  },
  CNY: {
    code: "CNY",
    symbol: "¥",
    channel: "alipay",
    billingModel: "one_time_pass",
    regionLabel: {
      en: "China Mainland",
      zh: "中国大陆（支付宝）",
      ja: "中国本土",
      ko: "중국 본토",
    },
    taxMode: "inclusive",
    plans: [
      { key: "pass_30", price: "¥9.90" },
      { key: "pass_90", price: "¥26.90", perMonth: "¥8.97", savingsPercent: 9 },
      { key: "pass_365", price: "¥89.00", perMonth: "¥7.42", savingsPercent: 25, featured: true },
    ],
  },
};
