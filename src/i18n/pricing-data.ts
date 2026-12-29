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
      en: "USD",
      zh: "美元",
      ja: "米ドル",
      ko: "미국 달러",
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
      en: "EUR",
      zh: "欧元",
      ja: "ユーロ",
      ko: "유로",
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
      en: "GBP",
      zh: "英镑",
      ja: "英ポンド",
      ko: "영국 파운드",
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
      en: "JPY",
      zh: "日元",
      ja: "日本円",
      ko: "일본 엔",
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
      en: "KRW",
      zh: "韩元",
      ja: "韓国ウォン",
      ko: "대한민국 원",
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
      en: "Alipay",
      zh: "支付宝",
      ja: "Alipay",
      ko: "Alipay",
    },
    taxMode: "inclusive",
    plans: [
      { key: "pass_30", price: "¥9.90" },
      { key: "pass_90", price: "¥26.90", perMonth: "¥8.97", savingsPercent: 9 },
      { key: "pass_365", price: "¥89.00", perMonth: "¥7.42", savingsPercent: 25, featured: true },
    ],
  },
};
