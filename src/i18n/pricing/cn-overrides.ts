import type { Locale } from "../types";
import type { PricingCopy } from "./types";

// Client-only single-track Alipay overrides when region === "cn".
// Never imported by SSR/static routes so global Paddle review output stays pure.
export function getCnPricingCopy(locale: Locale, base: PricingCopy): PricingCopy {
  if (locale === "zh") {
    return {
      ...base,
      meta: {
        ...base.meta,
        description:
          "Tuulik 桌面端、本地 AI、自带 API Key（BYOK）与本地 MCP 服务基于 GPL-3.0-only 永久免费。可选 Tuulik Cloud AI 支付宝一次性时长卡 ¥9.90/月起（实付最终价、到期不自动续费）。",
      },
      hero: {
        ...base.hero,
        titleLine1: "桌面客户端永久 ¥0。",
        titleLine2: "只为省心的托管路由付费。",
        badges: ["支付宝一次性时长卡", "实付最终价", "到期不自动续费", "无超额账单"],
      },
      currencySelector: {
        ...base.currencySelector,
        paddleHint: "",
        alipayHint:
          "通过支付宝购买一次性时长卡（月卡 / 季卡 / 年卡），实付最终价，到期不自动扣费。",
      },
      proSection: {
        ...base.proSection,
        ctaSubnote:
          "安装 Tuulik → 设置 › AI › Tuulik Cloud，通过支付宝购买时长卡或使用兑换码激活。",
        deliverySteps: [
          "下载并安装 macOS、Windows 或 Linux 版 Tuulik。",
          "打开客户端「设置 › AI › Tuulik Cloud」。",
          "通过支付宝购买一次性时长卡（实付最终价，不自动续费）或输入兑换码即时生效。",
        ],
        cancelAnytimeNote: "",
        noAutoRenewNote:
          "支付宝一次性时长卡到期后不自动扣款；本地邮箱功能、本地 AI 与 BYOK 继续照常免费使用。",
        taxNoteExclusive: "",
        taxNoteInclusive: "支付宝结账金额即为最终实付价，不另加税。",
      },
      comparison: {
        ...base.comparison,
        rows: [
          ...base.comparison.rows.slice(0, -1),
          {
            feature: "支付方式与续费",
            freeValue: "无需付费",
            proValue: "支付宝一次性时长卡（不自动续费）",
          },
        ],
      },
      morBox: {
        eyebrow: "账单与售后 · 实付最终价",
        title: "支付宝一次性时长卡，结账金额即为实付价。",
        body: "通过支付宝购买 30 天 / 90 天 / 365 天固定时长卡，无自动续费、到期不扣款。如遇重复扣款、兑换码无法激活或服务异常，请附订单截图邮件联系 lijunsong2@gmail.com 协助核实处理。",
        linksLabel: {
          terms: "服务条款",
          privacy: "隐私权政策",
          refund: "售后与退款说明",
          paddleTerms: "",
        },
      },
      faq: {
        ...base.faq,
        items: [
          base.faq.items[0],
          base.faq.items[1],
          {
            question: "时长卡会自动续费吗？到期后会怎样？",
            answer:
              "不会。通过支付宝购买的月卡（¥9.90 / 30 天）、季卡（¥26.90 / 90 天）与年卡（¥89.00 / 365 天）均为一次性固定时长，到期后不自动扣款；本地邮箱、本地 AI 与 BYOK 依然永久免费可用。",
          },
          {
            question: "标价是最终价格吗？售后怎么联系？",
            answer:
              "支付宝结账页面显示的金额即为最终实付价，不另加税。如遇重复扣款、兑换码无法激活或服务异常，请发送订单截图至 lijunsong2@gmail.com，我们会尽快协助处理。",
          },
          base.faq.items[4],
        ],
      },
    };
  }

  if (locale === "ja") {
    return {
      ...base,
      meta: {
        ...base.meta,
        description:
          "Tuulik デスクトップ版・ローカル AI・BYOK・MCP サーバーは GPL-3.0-only のもと永久無料。任意の Tuulik Cloud AI は Alipay 買い切りパス（¥9.90/30日〜・自動更新なし）。",
      },
      hero: {
        ...base.hero,
        badges: ["Alipay 買い切りパス", "最終支払額", "自動更新なし", "超過請求ゼロ"],
      },
      currencySelector: {
        ...base.currencySelector,
        paddleHint: "",
        alipayHint:
          "Alipay で固定期間パス（30 / 90 / 365 日）を購入できます。自動更新はありません。",
      },
      proSection: {
        ...base.proSection,
        ctaSubnote:
          "Tuulik をインストール → 設定 › AI › Tuulik Cloud から Alipay または引換コードで有効化できます。",
        deliverySteps: [
          "macOS・Windows・Linux 版の Tuulik をダウンロードしてインストールします。",
          "アプリ内の「設定 › AI › Tuulik Cloud」を開きます。",
          "Alipay で固定期間パスを購入（最終支払額・自動更新なし）または引換コードで即座に有効化できます。",
        ],
        cancelAnytimeNote: "",
        noAutoRenewNote:
          "固定期間パスは自動更新されません。期限終了後もローカル機能と BYOK は引き続き無料です。",
        taxNoteExclusive: "",
        taxNoteInclusive: "Alipay の決済画面に表示される金額が最終支払額です。",
      },
      comparison: {
        ...base.comparison,
        rows: [
          ...base.comparison.rows.slice(0, -1),
          {
            feature: "決済方式・更新",
            freeValue: "無料",
            proValue: "Alipay 買い切りパス（自動更新なし）",
          },
        ],
      },
      morBox: {
        eyebrow: "お支払いとサポート · 最終支払額",
        title: "Alipay 固定期間パス（自動更新なし）。",
        body: "30 / 90 / 365 日の固定期間パスを Alipay で購入できます。二重課金や有効化エラーなどの際は、注文画面のスクリーンショットを添えて lijunsong2@gmail.com までご連絡ください。",
        linksLabel: {
          terms: "利用規約",
          privacy: "プライバシーポリシー",
          refund: "返金・サポート案内",
          paddleTerms: "",
        },
      },
      faq: {
        ...base.faq,
        items: [
          base.faq.items[0],
          base.faq.items[1],
          {
            question: "パスは自動更新されますか？",
            answer:
              "いいえ。Alipay の 30 日（¥9.90）/ 90 日（¥26.90）/ 365 日（¥89.00）パスは固定期間の買い切り型で、自動更新はされません。期限後もローカル機能と BYOK は無料のまま利用できます。",
          },
          {
            question: "表示価格は最終金額ですか？サポート連絡先は？",
            answer:
              "はい、Alipay の決済画面に表示される金額が最終支払額です。二重課金やコード有効化の不具合は lijunsong2@gmail.com までご連絡ください。",
          },
          base.faq.items[4],
        ],
      },
    };
  }

  if (locale === "ko") {
    return {
      ...base,
      meta: {
        ...base.meta,
        description:
          "Tuulik 데스크톱 앱, 로컬 AI, BYOK, MCP 서버는 GPL-3.0-only 아래 영구 무료입니다. 선택형 Tuulik Cloud AI는 Alipay 기간제 패스로 이용할 수 있습니다(자동 갱신 없음).",
      },
      hero: {
        ...base.hero,
        badges: ["Alipay 기간제 패스", "최종 결제액", "자동 갱신 없음", "추가 요금 없음"],
      },
      currencySelector: {
        ...base.currencySelector,
        paddleHint: "",
        alipayHint:
          "Alipay로 고정 기간 패스(30 / 90 / 365일)를 구매할 수 있으며 자동 갱신되지 않습니다.",
      },
      proSection: {
        ...base.proSection,
        ctaSubnote:
          "Tuulik 설치 → 설정 › AI › Tuulik Cloud에서 Alipay 결제 또는 코드 등록으로 활성화할 수 있습니다.",
        deliverySteps: [
          "macOS, Windows 또는 Linux용 Tuulik을 다운로드하여 설치합니다.",
          "앱 내 '설정 › AI › Tuulik Cloud'를 엽니다.",
          "Alipay로 기간제 패스를 구매(최종 결제액, 자동 갱신 없음)하거나 코드를 입력해 즉시 활성화합니다.",
        ],
        cancelAnytimeNote: "",
        noAutoRenewNote:
          "기간제 패스는 만료 후 자동 결제되지 않으며 로컬 기능과 BYOK는 계속 무료입니다.",
        taxNoteExclusive: "",
        taxNoteInclusive: "Alipay 결제 화면에 표시되는 금액이 최종 결제액입니다.",
      },
      comparison: {
        ...base.comparison,
        rows: [
          ...base.comparison.rows.slice(0, -1),
          {
            feature: "결제 방식 및 갱신",
            freeValue: "무료",
            proValue: "Alipay 기간제 패스 (자동 갱신 없음)",
          },
        ],
      },
      morBox: {
        eyebrow: "결제 및 지원 · 최종 결제액",
        title: "Alipay 기간제 패스 (자동 갱신 없음).",
        body: "30 / 90 / 365일 고정 기간 패스를 Alipay로 구매할 수 있습니다. 중복 결제나 코드 활성화 문제가 발생하면 주문 화면 캡처와 함께 lijunsong2@gmail.com 으로 문의해 주세요.",
        linksLabel: {
          terms: "이용약관",
          privacy: "개인정보처리방침",
          refund: "환불 및 지원 안내",
          paddleTerms: "",
        },
      },
      faq: {
        ...base.faq,
        items: [
          base.faq.items[0],
          base.faq.items[1],
          {
            question: "패스는 자동 갱신되나요?",
            answer:
              "아니요. Alipay 30일(¥9.90) / 90일(¥26.90) / 365일(¥89.00) 패스는 고정 기간 이용권으로 만료 후 자동 결제되지 않습니다. 만료 후에도 로컬 기능과 BYOK는 계속 무료로 쓸 수 있습니다.",
          },
          {
            question: "표시 가격이 최종 결제액인가요? 문의는 어디로 하나요?",
            answer:
              "네, Alipay 결제 화면 금액이 최종 결제액입니다. 중복 결제나 활성화 오류는 lijunsong2@gmail.com 으로 연락해 주세요.",
          },
          base.faq.items[4],
        ],
      },
    };
  }

  return {
    ...base,
    meta: {
      ...base.meta,
      description:
        "The Tuulik desktop email client, local AI, BYOK, and MCP server stay free under GPL-3.0-only. Optional Tuulik Cloud AI is available as an Alipay one-time pass starting at ¥9.90/30 days (final price, no auto-renewal).",
    },
    hero: {
      ...base.hero,
      badges: ["Alipay one-time pass", "Final price", "No auto-renewal", "Zero overage bills"],
    },
    currencySelector: {
      ...base.currencySelector,
      paddleHint: "",
      alipayHint:
        "Pay once via Alipay for a fixed 30, 90, or 365-day pass. Final price, no automatic renewal.",
    },
    proSection: {
      ...base.proSection,
      ctaSubnote:
        "Install Tuulik → Settings › AI › Tuulik Cloud to buy a pass via Alipay or redeem an activation code.",
      deliverySteps: [
        "Download and install Tuulik on macOS, Windows, or Linux.",
        "Open Settings › AI › Tuulik Cloud inside the desktop app.",
        "Purchase a one-time pass with Alipay (final price, no auto-renewal) or redeem a code to activate immediately.",
      ],
      cancelAnytimeNote: "",
      noAutoRenewNote:
        "One-time passes do not renew automatically. Local features, local AI, and BYOK keep working for free after expiry.",
      taxNoteExclusive: "",
      taxNoteInclusive: "The amount shown at Alipay checkout is your final price.",
    },
    comparison: {
      ...base.comparison,
      rows: [
        ...base.comparison.rows.slice(0, -1),
        {
          feature: "Payment & renewal",
          freeValue: "Free",
          proValue: "Alipay one-time pass (no auto-renewal)",
        },
      ],
    },
    morBox: {
      eyebrow: "Billing & Support · Final Price",
      title: "Alipay one-time passes with no automatic renewal.",
      body: "Buy a fixed 30, 90, or 365-day pass with Alipay at the final listed price. For duplicate charges, activation issues, or service questions, email lijunsong2@gmail.com with your order screenshot.",
      linksLabel: {
        terms: "Terms of Service",
        privacy: "Privacy Policy",
        refund: "Refund & Support",
        paddleTerms: "",
      },
    },
    faq: {
      ...base.faq,
      items: [
        base.faq.items[0],
        base.faq.items[1],
        {
          question: "Do one-time passes renew automatically?",
          answer:
            "No. Alipay 30-day (¥9.90), 90-day (¥26.90), and 365-day (¥89.00) passes are fixed-term purchases with no automatic renewal. Local mail sync, local AI, and BYOK stay free after expiry.",
        },
        {
          question: "Is the listed price final? How do I get billing help?",
          answer:
            "Yes, the amount shown at Alipay checkout is your final price with no extra tax added. For duplicate charges or activation issues, email lijunsong2@gmail.com.",
        },
        base.faq.items[4],
      ],
    },
  };
}
