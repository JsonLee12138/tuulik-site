// @env browser
import type { Locale } from "../i18n/types";
import { REGION_EVENT, resolveClientRegion } from "./region-client";

interface CnLegalCopy {
  footerBillingNotice: string;
  privacyPaymentHeading: string;
  privacyPaymentParagraphs: string[];
  termsBillingHeading: string;
  termsBillingParagraphs: string[];
  termsBillingBullets: string[];
  refundSubtitle: string;
  refundFacts: Array<{ label: string; value: string; href?: string }>;
  refundCalloutTitle: string;
  refundCalloutBody: string;
  refundSections: Array<{
    id: string;
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export function getCnLegalCopy(locale: Locale): CnLegalCopy {
  if (locale === "zh") {
    return {
      footerBillingNotice: "Tuulik Cloud AI 支持支付宝一次性时长卡，实付最终价，到期不自动续费。",
      privacyPaymentHeading: "6. 支付与账单数据处理（支付宝）",
      privacyPaymentParagraphs: [
        "开发者不接触、不收集、不存储你的完整银行卡号、支付密码或银行账户凭据。",
        "一次性时长卡的支付流程与交易凭据由支付宝（Alipay）依据其隐私政策独立处理。后端仅接收非敏感的订单状态与权益到期时间以完成开通与校验。",
      ],
      termsBillingHeading: "3. 定价、一次性时长卡与到期说明",
      termsBillingParagraphs: [
        "定价页（https://tuulik.jsonlee12138.com/zh/pricing/）展示的价格为最终实付价，不另加税。",
      ],
      termsBillingBullets: [
        "一次性时长卡（支付宝）：提供 30 天 / 90 天 / 365 天固定时长卡，无自动续费，到期后不会扣款。",
        "到期后：桌面端本地邮箱同步、本地 AI 与 BYOK 功能均不受限制，继续免费可用。",
      ],
      refundSubtitle: "说明可选 Tuulik Cloud AI 一次性时长卡的售后支持与退款处理流程。",
      refundFacts: [
        { label: "计费方式", value: "支付宝一次性时长卡" },
        { label: "续费规则", value: "到期不自动扣费" },
        { label: "运营主体", value: "Junsong Li（Tuulik）" },
        { label: "支持邮箱", value: "lijunsong2@gmail.com", href: "mailto:lijunsong2@gmail.com" },
      ],
      refundCalloutTitle: "售后与异常订单保障",
      refundCalloutBody:
        "Tuulik Cloud AI 一次性时长卡在结账时即确认最终实付价，到期不自动续费。如遇重复扣款、兑换码无法激活或服务异常，请附订单截图联系 lijunsong2@gmail.com。",
      refundSections: [
        {
          id: "window",
          heading: "1. 适用范围",
          paragraphs: [
            "本页面适用于通过支付宝购买的 Tuulik Cloud AI 30 天 / 90 天 / 365 天一次性时长卡订单。由于不包含自动续费，到期后不会产生任何隐性扣款。",
          ],
        },
        {
          id: "how-to-request",
          heading: "2. 售后申请方式",
          paragraphs: [
            "如遇重复扣款、支付成功未到账、兑换码无法激活或无法正常使用服务，请发送邮件至 lijunsong2@gmail.com，并附上支付宝账单详情截图与问题说明，我们将尽快核实并协助处理。",
          ],
        },
        {
          id: "cancellation",
          heading: "3. 到期与免费功能保障",
          paragraphs: [
            "一次性时长卡无需手动取消，到期后自动停止托管额度且不会扣费；开源桌面客户端、本地邮箱同步、本地 AI 与 BYOK 功能始终不受影响，继续免费使用。",
          ],
        },
      ],
    };
  }

  if (locale === "ja") {
    return {
      footerBillingNotice:
        "Tuulik Cloud AI は Alipay 買い切りパスに対応（最終支払額・自動更新なし）。",
      privacyPaymentHeading: "6. お支払い・請求データの処理（Alipay）",
      privacyPaymentParagraphs: [
        "開発者はカード番号・暗証番号・銀行口座情報に触れず、保存もしません。",
        "固定期間パスの決済処理は Alipay のプライバシーポリシーに基づき独立して処理されます。バックエンドは有効化と検証に必要な非機密の注文状態のみを受け取ります。",
      ],
      termsBillingHeading: "3. 料金・買い切りパス・満了後の扱い",
      termsBillingParagraphs: [
        "料金ページに表示される Alipay 金額が最終支払額です（追加税なし）。",
      ],
      termsBillingBullets: [
        "買い切りパス（Alipay）：30 / 90 / 365 日の固定期間型で、自動更新・満了時の課金はありません。",
        "満了後：デスクトップ版のローカル同期・ローカル AI・BYOK はそのまま無料で利用できます。",
      ],
      refundSubtitle: "Tuulik Cloud AI 買い切りパスのサポート・返金対応について説明します。",
      refundFacts: [
        { label: "決済方式", value: "Alipay 買い切りパス" },
        { label: "自動更新", value: "なし" },
        { label: "運営者", value: "Junsong Li (Tuulik)" },
        { label: "サポート", value: "lijunsong2@gmail.com", href: "mailto:lijunsong2@gmail.com" },
      ],
      refundCalloutTitle: "購入後のサポート案内",
      refundCalloutBody:
        "Alipay 買い切りパスは自動更新されません。二重課金・コード有効化エラー・サービス不具合がある場合は、注文画面のスクリーンショットを添えて lijunsong2@gmail.com までご連絡ください。",
      refundSections: [
        {
          id: "window",
          heading: "1. 対象となる注文",
          paragraphs: [
            "Alipay で購入した Tuulik Cloud AI の 30 / 90 / 365 日固定期間パスが対象です。",
          ],
        },
        {
          id: "how-to-request",
          heading: "2. お問い合わせ方法",
          paragraphs: [
            "二重課金や有効化エラーの際は、注文詳細のスクリーンショットを添えて lijunsong2@gmail.com までメールをお送りください。",
          ],
        },
        {
          id: "cancellation",
          heading: "3. 満了後の動作",
          paragraphs: [
            "解約手続きは不要です。満了後もローカル同期・ローカル AI・BYOK は無料のまま利用できます。",
          ],
        },
      ],
    };
  }

  if (locale === "ko") {
    return {
      footerBillingNotice:
        "Tuulik Cloud AI는 Alipay 기간제 패스를 지원합니다(최종 결제액·자동 갱신 없음).",
      privacyPaymentHeading: "6. 결제 및 청구 데이터 처리 (Alipay)",
      privacyPaymentParagraphs: [
        "개발자는 카드 번호, 비밀번호 또는 은행 계좌 정보를 수집·저장하지 않습니다.",
        "기간제 패스 결제는 Alipay 개인정보처리방침에 따라 독립적으로 처리되며, 백엔드는 활성화 확인에 필요한 비민감 주문 상태만 수신합니다.",
      ],
      termsBillingHeading: "3. 요금, 기간제 패스 및 만료 안내",
      termsBillingParagraphs: [
        "요금 페이지에 표시되는 Alipay 금액이 추가 세금 없는 최종 결제액입니다.",
      ],
      termsBillingBullets: [
        "기간제 패스(Alipay): 30 / 90 / 365일 고정 기간 이용권으로 자동 갱신되지 않습니다.",
        "만료 후: 데스크톱 로컬 동기화, 로컬 AI, BYOK는 계속 무료로 이용할 수 있습니다.",
      ],
      refundSubtitle: "Tuulik Cloud AI 기간제 패스의 지원 및 환불 절차를 안내합니다.",
      refundFacts: [
        { label: "결제 방식", value: "Alipay 기간제 패스" },
        { label: "자동 갱신", value: "없음" },
        { label: "운영자", value: "Junsong Li (Tuulik)" },
        {
          label: "지원 이메일",
          value: "lijunsong2@gmail.com",
          href: "mailto:lijunsong2@gmail.com",
        },
      ],
      refundCalloutTitle: "주문 지원 안내",
      refundCalloutBody:
        "Alipay 기간제 패스는 만료 후 자동 결제되지 않습니다. 중복 결제나 활성화 오류가 있으면 주문 화면 캡처와 함께 lijunsong2@gmail.com 으로 연락해 주세요.",
      refundSections: [
        {
          id: "window",
          heading: "1. 적용 대상",
          paragraphs: [
            "Alipay로 구매한 Tuulik Cloud AI 30 / 90 / 365일 기간제 패스 주문에 적용됩니다.",
          ],
        },
        {
          id: "how-to-request",
          heading: "2. 문의 방법",
          paragraphs: [
            "중복 결제, 미적용 또는 활성화 오류가 발생하면 주문 스크린샷과 함께 lijunsong2@gmail.com 으로 메일을 보내 주세요.",
          ],
        },
        {
          id: "cancellation",
          heading: "3. 만료 후 무료 기능",
          paragraphs: [
            "별도의 해지 절차가 필요 없으며, 만료 후에도 로컬 동기화, 로컬 AI, BYOK는 무료로 계속 작동합니다.",
          ],
        },
      ],
    };
  }

  return {
    footerBillingNotice:
      "Tuulik Cloud AI supports Alipay one-time passes at the final price with no auto-renewal.",
    privacyPaymentHeading: "6. Payment & Billing Data (Alipay)",
    privacyPaymentParagraphs: [
      "The developer does not access, collect, or store your full card number, PIN, or bank account credentials.",
      "One-time pass payments are processed independently by Alipay under its privacy policy. The backend receives only non-sensitive order status and expiry metadata to activate access.",
    ],
    termsBillingHeading: "3. Pricing, One-Time Passes & Expiry",
    termsBillingParagraphs: [
      "Prices displayed for Alipay one-time passes are the final amount paid with no extra tax added.",
    ],
    termsBillingBullets: [
      "One-time passes (Alipay): Fixed 30, 90, or 365-day terms with no automatic renewal or recurring charge.",
      "After expiry: Local mail sync, local AI, and BYOK remain free and unrestricted.",
    ],
    refundSubtitle: "Support and refund handling for Tuulik Cloud AI one-time passes.",
    refundFacts: [
      { label: "Billing", value: "Alipay one-time pass" },
      { label: "Auto-renewal", value: "None" },
      { label: "Operator", value: "Junsong Li (Tuulik)" },
      { label: "Support", value: "lijunsong2@gmail.com", href: "mailto:lijunsong2@gmail.com" },
    ],
    refundCalloutTitle: "Order support",
    refundCalloutBody:
      "One-time passes never renew automatically. For duplicate charges, activation issues, or service errors, email lijunsong2@gmail.com with a screenshot of your order.",
    refundSections: [
      {
        id: "window",
        heading: "1. Covered orders",
        paragraphs: [
          "Applies to 30, 90, and 365-day Tuulik Cloud AI one-time passes purchased via Alipay.",
        ],
      },
      {
        id: "how-to-request",
        heading: "2. How to contact support",
        paragraphs: [
          "If you encounter a duplicate charge, missing activation, or redemption issue, email lijunsong2@gmail.com with your order screenshot and details.",
        ],
      },
      {
        id: "cancellation",
        heading: "3. Expiry & free core",
        paragraphs: [
          "No cancellation is required. After a pass expires, local sync, local AI, and BYOK continue working for free.",
        ],
      },
    ],
  };
}

function getCurrentLocale(): Locale {
  const lang = (document.documentElement.lang || "en").toLowerCase();
  if (lang.startsWith("zh")) return "zh";
  if (lang.startsWith("ja")) return "ja";
  if (lang.startsWith("ko")) return "ko";
  return "en";
}

function applyLegalOverridesForPage(page: "privacy" | "terms" | "refund"): void {
  const locale = getCurrentLocale();
  const copy = getCnLegalCopy(locale);

  if (page === "privacy") {
    const section = document.getElementById("payment-data");
    if (!section) return;
    const heading = section.querySelector("h2");
    if (heading) heading.textContent = copy.privacyPaymentHeading;
    const paragraphs = section.querySelectorAll("p");
    paragraphs.forEach((p, idx) => {
      if (copy.privacyPaymentParagraphs[idx]) {
        p.textContent = copy.privacyPaymentParagraphs[idx];
      }
    });
    const linksWrap = section.querySelector<HTMLElement>("[data-legal-payment-links]");
    if (linksWrap) linksWrap.hidden = true;
    const tocLink = document.querySelector<HTMLAnchorElement>('a[href="#payment-data"]');
    if (tocLink) tocLink.textContent = copy.privacyPaymentHeading;
    return;
  }

  if (page === "terms") {
    const callout = document.querySelector<HTMLElement>("[data-terms-mor-callout]");
    if (callout) callout.hidden = true;
    const morSection = document.getElementById("mor");
    if (morSection) morSection.hidden = true;
    const morTocLink = document.querySelector<HTMLAnchorElement>('a[href="#mor"]');
    if (morTocLink) morTocLink.hidden = true;

    const billing = document.getElementById("billing-renewal");
    if (billing) {
      const heading = billing.querySelector("h2");
      if (heading) heading.textContent = copy.termsBillingHeading;
      const para = billing.querySelector("p");
      if (para) para.textContent = copy.termsBillingParagraphs[0];
      const list = billing.querySelector("ul");
      if (list) {
        list.innerHTML = copy.termsBillingBullets
          .map(
            (text) =>
              `<li class="flex items-start gap-3"><span class="mt-2.5 h-1.5 w-1.5 rounded-[1px] bg-ink shrink-0" aria-hidden="true"></span><span>${text}</span></li>`,
          )
          .join("");
      }
      const tocLink = document.querySelector<HTMLAnchorElement>('a[href="#billing-renewal"]');
      if (tocLink) tocLink.textContent = copy.termsBillingHeading;
    }
    return;
  }

  if (page === "refund") {
    const subtitle = document.querySelector<HTMLElement>("[data-refund-subtitle]");
    if (subtitle) subtitle.textContent = copy.refundSubtitle;

    const factsGrid = document.querySelector<HTMLElement>("[data-refund-facts]");
    if (factsGrid) {
      const cards = factsGrid.querySelectorAll<HTMLElement>(":scope > div");
      copy.refundFacts.forEach((fact, idx) => {
        const card = cards[idx];
        if (!card) return;
        const labelEl = card.querySelector("div");
        if (labelEl) labelEl.textContent = fact.label;
        const valueLink = card.querySelector("a");
        const valueDiv = card.querySelectorAll("div")[1];
        if (fact.href && valueLink) {
          valueLink.textContent = fact.value;
          valueLink.href = fact.href;
        } else if (valueDiv) {
          valueDiv.textContent = fact.value;
        }
      });
    }

    const callout = document.querySelector<HTMLElement>("[data-refund-callout]");
    if (callout) {
      const titleSpan = callout.querySelector("h2 span:last-child");
      if (titleSpan) titleSpan.textContent = copy.refundCalloutTitle;
      const bodyEl = callout.querySelector("p");
      if (bodyEl) bodyEl.textContent = copy.refundCalloutBody;
      callout.querySelectorAll<HTMLAnchorElement>("a[target='_blank']").forEach((a) => {
        a.hidden = true;
      });
    }

    const article = document.querySelector<HTMLElement>("[data-refund-article]");
    const toc = document.querySelector<HTMLElement>("[data-refund-toc]");
    if (article) {
      const sections = article.querySelectorAll<HTMLElement>("section");
      const allowedIds = new Set(copy.refundSections.map((s) => s.id));
      sections.forEach((section) => {
        const override = copy.refundSections.find((s) => s.id === section.id);
        if (!override) {
          section.hidden = !allowedIds.has(section.id);
          const tocItem = toc?.querySelector<HTMLAnchorElement>(`a[href="#${section.id}"]`);
          if (tocItem) tocItem.hidden = true;
          return;
        }
        section.hidden = false;
        const heading = section.querySelector("h2");
        if (heading) heading.textContent = override.heading;
        const p = section.querySelector("p");
        if (p && override.paragraphs[0]) p.textContent = override.paragraphs[0];
        const ul = section.querySelector("ul");
        if (ul) ul.hidden = true;
        const tocItem = toc?.querySelector<HTMLAnchorElement>(`a[href="#${section.id}"]`);
        if (tocItem) {
          tocItem.hidden = false;
          tocItem.textContent = override.heading;
        }
      });
    }
  }
}

export function initLegalRegionOverrides(page: "privacy" | "terms" | "refund"): void {
  const sync = (region: string) => {
    if (region === "cn") {
      applyLegalOverridesForPage(page);
    }
  };

  if (document.documentElement.dataset.region === "cn") {
    sync("cn");
  }

  window.addEventListener(REGION_EVENT, (event) => {
    const region = (event as CustomEvent<{ region?: string }>).detail?.region;
    if (region) sync(region);
  });

  resolveClientRegion().then((state) => sync(state.region));
}
