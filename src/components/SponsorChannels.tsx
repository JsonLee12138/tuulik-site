import type { Locale, SiteCopy } from "../i18n/types";
import { useDetectedRegion } from "../lib/region-client";
import { KOFI_URL } from "../lib/support";

interface SponsorChannelsProps {
  locale: Locale;
  page: SiteCopy["sponsorPage"];
  pricingHref: string;
}

interface CnSponsorCopy {
  separationTitle: string;
  separationBody: string;
  channelBadge: string;
  wechatTitle: string;
  wechatBody: string;
  wechatAlt: string;
  wechatCaption: string;
}

const GLOBAL_BADGE: Record<Locale, string> = {
  en: "Ko-fi",
  zh: "Ko-fi",
  ja: "Ko-fi",
  ko: "Ko-fi",
};

const CN_SPONSOR_COPY: Record<Locale, CnSponsorCopy> = {
  zh: {
    separationTitle: "与商业计费完全隔离说明",
    separationBody:
      "本页的自愿赞赏仅用于支持 GPL-3.0-only 开源客户端本体持续开发，不兑换任何商业权益、托管 AI 额度或服务承诺，与 Tuulik Cloud AI 付费服务完全无关。",
    channelBadge: "微信赞赏",
    wechatTitle: "微信扫码请我喝杯咖啡",
    wechatBody: "使用微信扫一扫送出一笔自愿赞赏，无需订阅、没有负担，纯粹支持开源桌面端。",
    wechatAlt: "JsonLee 的微信赞赏码",
    wechatCaption: "微信扫码 · 自愿支持开源本体",
  },
  en: {
    separationTitle: "Separate from commercial billing",
    separationBody:
      "Voluntary tips only support the GPL-3.0-only open-source desktop client. They do not grant any commercial entitlements, hosted AI credits, or service-level commitments.",
    channelBadge: "WeChat",
    wechatTitle: "WeChat Tip QR",
    wechatBody: "Scan with WeChat to leave an optional tip supporting the open-source app.",
    wechatAlt: "JsonLee's WeChat tip QR code",
    wechatCaption: "Scan with WeChat · Voluntary open-source support",
  },
  ja: {
    separationTitle: "商用課金とは完全に独立しています",
    separationBody:
      "任意の支援は GPL-3.0-only のオープンソース版開発を応援するためのものです。商用利用権やホスト型 AI クレジットは付与されず、Tuulik Cloud AI の有料プランとは無関係です。",
    channelBadge: "WeChat",
    wechatTitle: "WeChat チップ QR",
    wechatBody: "WeChat でスキャンして、オープンソース開発への任意の応援を送れます。",
    wechatAlt: "JsonLee の WeChat QR コード",
    wechatCaption: "WeChat でスキャン · 任意の支援",
  },
  ko: {
    separationTitle: "상업 결제와 완전히 분리되어 있습니다",
    separationBody:
      "자발적 후원은 GPL-3.0-only 오픈소스 데스크톱 클라이언트 개발만을 응원하기 위한 것입니다. 상업적 혜택이나 호스팅 AI 크레딧을 제공하지 않으며 유료 요금제와 무관합니다.",
    channelBadge: "WeChat",
    wechatTitle: "WeChat 후원 QR",
    wechatBody: "WeChat으로 스캔하여 오픈소스 앱 개발에 자발적인 응원을 보낼 수 있습니다.",
    wechatAlt: "JsonLee WeChat 후원 QR 코드",
    wechatCaption: "WeChat 스캔 · 자발적 오픈소스 응원",
  },
};

function CoffeeMedallion() {
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-instant-soft text-instant shrink-0">
      <svg
        className="h-5 w-5 overflow-visible"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path className="coffee-steam-1" d="M6 2.5v2" />
        <path className="coffee-steam-2" d="M10 1.5v2.5" />
        <path className="coffee-steam-3" d="M14 2.5v2" />
        <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
      </svg>
    </span>
  );
}

export default function SponsorChannels({ locale, page, pricingHref }: SponsorChannelsProps) {
  const { region } = useDetectedRegion();
  const isCn = region === "cn";
  const cnCopy = CN_SPONSOR_COPY[locale];

  return (
    <div data-region-sensitive className="flex flex-col gap-5">
      {/* Primary single-track tip card */}
      <div className="card border border-strong bg-elevated p-7 sm:p-8 shadow-[var(--shadow-card)] flex flex-col gap-6">
        <div className="flex items-center justify-between gap-3">
          <CoffeeMedallion />
          <span className="inline-flex items-center rounded-full border border-hairline bg-surface px-3 py-1 text-[12px] font-medium text-ink-secondary">
            {isCn ? cnCopy.channelBadge : GLOBAL_BADGE[locale]}
          </span>
        </div>

        {isCn ? (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-ink m-0">
                {cnCopy.wechatTitle}
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-ink-secondary m-0">
                {cnCopy.wechatBody}
              </p>
            </div>

            <div className="flex flex-col items-center gap-3.5 pt-1">
              <div className="rounded-2xl border border-hairline bg-white p-4 shadow-sm transition-transform duration-200 hover:scale-[1.015]">
                <img
                  src="/wechat-reward.jpg"
                  alt={cnCopy.wechatAlt}
                  width="200"
                  height="200"
                  loading="lazy"
                  decoding="async"
                  className="h-[200px] w-[200px] object-contain block"
                />
              </div>
              <span className="inline-flex items-center rounded-full bg-safe-soft px-3 py-1 text-[12px] font-medium text-safe">
                {cnCopy.wechatCaption}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-ink m-0">
                {page.kofiTitle}
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-ink-secondary m-0">{page.kofiBody}</p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={KOFI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full no-underline"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10 2v2" />
                  <path d="M14 2v2" />
                  <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
                  <path d="M6 2v2" />
                </svg>
                <span>{page.kofiCta}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <p className="m-0 text-center text-[12px] text-ink-muted">{page.kofiCaption}</p>
            </div>
          </div>
        )}
      </div>

      {/* Separation notice card */}
      <aside className="rounded-2xl border border-hairline bg-surface p-5 sm:p-6 flex flex-col gap-2.5">
        <h2 className="text-[14px] font-semibold text-ink m-0 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-ink shrink-0" aria-hidden="true" />
          <span>{isCn ? cnCopy.separationTitle : page.separationTitle}</span>
        </h2>
        <p className="text-[13.5px] leading-[1.65] text-ink-secondary m-0">
          {isCn ? cnCopy.separationBody : page.separationBody}
        </p>
        <p className="text-[13px] leading-[1.6] text-ink-secondary m-0 pt-2.5 mt-0.5 border-t border-hairline">
          <span>{page.pricingRedirectLabel} </span>
          <a
            href={pricingHref}
            className="text-ink font-medium underline underline-offset-4 hover:opacity-75"
          >
            {page.pricingRedirectCta} →
          </a>
        </p>
      </aside>
    </div>
  );
}
