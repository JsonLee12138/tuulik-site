import type { PricingCopy } from "./types";

export const koPricing: PricingCopy = {
  meta: {
    title: "요금 안내 — Tuulik 및 선택형 Tuulik Cloud AI",
    description:
      "Tuulik 데스크톱 앱, 로컬 AI, BYOK, MCP 서버는 GPL-3.0-only 아래 영구 무료입니다. 선택형 Tuulik Cloud AI는 월 ₩6,900~(세금 별도·결제 시 합산·언제든 해지·14일 환불).",
  },
  hero: {
    eyebrow: "솔직한 요금제 · 오픈소스 코어 영구 무료",
    titleLine1: "데스크톱 앱은 영구 ₩0.",
    titleLine2: "호스팅 편의가 필요할 때만 결제하세요.",
    subtitle:
      "예전 AI 이메일 앱이 비싼 구독료와 전체 메일 클라우드 위탁을 요구했던 데엔 이유가 있었습니다. 모델이 비쌌기 때문입니다. 하지만 이제 실행 비용은 크게 낮아졌고, 진짜 병목은 당신의 판단과 최종 승인입니다. 데스크톱 앱, 로컬 AI, 개인 API 키(BYOK)는 ₩0로 유지하세요. 키 관리와 모델 다운로드를 신경 쓰기 싫을 때만 Tuulik Cloud AI를 선택하면 됩니다.",
    badges: [
      "세금 별도(결제 시 합산)",
      "언제든 해지 가능",
      "14일 환불 정책",
      "Paddle.com 영수증 발급",
    ],
  },
  currencySelector: {
    autoRegionHint: "접속 지역에 따라 통화와 결제 방식이 자동으로 표시됩니다.",
    paddleHint:
      "표시 가격은 세금 별도입니다. 적용되는 VAT / Sales Tax / JCT는 결제 시 Paddle.com(Merchant of Record)이 자동 계산하여 합산합니다.",
    alipayHint: "",
    taxExclusiveBadge: "세금 별도(결제 시 합산)",
    taxFinalBadge: "최종 결제액",
  },
  freeCard: {
    badge: "무료 · GPL-3.0-only",
    title: "오픈소스 데스크톱",
    cadence: "영구 무료 · 계정 생성 불필요",
    description:
      "Gmail, Outlook, iCloud, 네이버 메일 및 모든 IMAP 메일함을 직접 연결해 메일 저장소와 키, 최종 결정권을 내 PC에 둔 채 무료로 이용하세요.",
    highlights: [
      "macOS, Windows, Linux 네이티브 데스크톱 클라이언트",
      "Gmail, Outlook, iCloud, Fastmail, 네이버 메일 및 모든 IMAP 직접 연결",
      "로컬 SQLite + FTS5 오프라인 전문 검색",
      "AES-256-GCM 암호화 및 OS 키체인 보호",
      "L0 규칙, 내장 로컬 AI(Laya / Qwen via llama-server) 및 BYOK 지원",
      "사용자 승인 카드 및 로컬 stdio MCP 서버",
    ],
    cta: "Tuulik 무료 다운로드",
  },
  proSection: {
    badge: "선택형 옵션 · 호스팅 AI",
    title: "Tuulik Cloud AI",
    subtitle:
      "분류, 다국어 요약, 인라인 번역, 답장 초안을 위한 호스팅 라우팅 서비스입니다. 이유는 단 하나입니다. API 키와 로컬 모델 관리를 대신해 드리기 위해서입니다.",
    recommendedTag: "추천",
    subscriptionTag: "자동 갱신 구독",
    oneTimeTag: "기간제 패스",
    billingCycleLabels: {
      subscription: "자동 갱신 · 언제든 해지 가능",
      oneTime: "고정 기간 · 자동 갱신 없음",
    },
    savePrefix: "절약",
    perMonthSuffix: "/월",
    planLabels: {
      monthly: "월간 구독",
      yearly: "연간 구독",
      pass_30: "30일 패스",
      pass_90: "90일 패스",
      pass_365: "365일 패스",
    },
    planNotes: {
      monthly: "부담 없이 시작하는 월간 자동 갱신 구독.",
      yearly: "매일의 메일 분류·요약·초안 작성에 가장 유리한 연간 요금제.",
      pass_30: "자동 갱신 없는 30일 호스팅 AI 이용권.",
      pass_90: "자동 갱신 없는 90일 호스팅 AI 이용권.",
      pass_365: "가장 낮은 월 평균 비용의 365일 이용권.",
    },
    cancelAnytimeNote:
      "구독은 해지 전까지 자동 갱신됩니다. 영수증 이메일의 Paddle Customer Portal 링크 또는 lijunsong2@gmail.com 으로 언제든 해지할 수 있으며, 현재 결제 기간 종료 시까지 유지됩니다.",
    noAutoRenewNote:
      "고정 기간 이용권은 자동 갱신되지 않으며, 만료 후에도 로컬 기능과 BYOK는 계속 사용할 수 있습니다.",
    taxNoteExclusive:
      "표시 가격은 세금 별도이며, 적용되는 VAT / Sales Tax / JCT는 결제 시 Paddle.com이 합산합니다.",
    taxNoteInclusive: "결제 화면의 금액이 추가 세금 없는 최종 결제액입니다.",
    ctaLabel: "다운로드 후 Tuulik에서 활성화",
    ctaSubnote:
      "Tuulik 설치 → 설정 › AI › Tuulik Cloud에서 Paddle.com 결제 또는 코드 등록으로 활성화할 수 있습니다.",
    deliveryTitle: "활성화 방법",
    deliverySteps: [
      "macOS, Windows 또는 Linux용 Tuulik을 다운로드하여 설치합니다.",
      "앱 내 '설정 › AI › Tuulik Cloud'를 엽니다.",
      "Paddle.com 결제(결제 시 세금 계산·영수증 발급)를 완료하면 즉시 활성화됩니다.",
    ],
  },
  comparison: {
    heading: "무료로 유지되는 기능 vs. 호스팅 AI가 더하는 것",
    featureCol: "기능",
    freeCol: "무료 / 오픈소스 (₩0)",
    proCol: "Tuulik Cloud AI",
    rows: [
      {
        feature: "데스크톱 클라이언트 (macOS, Windows, Linux)",
        freeValue: "포함",
        proValue: "포함",
      },
      {
        feature: "Gmail, Outlook, iCloud, 네이버 메일 및 IMAP",
        freeValue: "포함",
        proValue: "포함",
      },
      {
        feature: "로컬 SQLite + FTS5 검색 및 OS 키체인 암호화",
        freeValue: "포함",
        proValue: "포함",
      },
      {
        feature: "L0 규칙 및 사용자 승인 카드",
        freeValue: "포함",
        proValue: "포함",
      },
      {
        feature: "내장 로컬 AI (Laya / Qwen via llama-server)",
        freeValue: "포함",
        proValue: "포함",
      },
      {
        feature: "개인 API 키 연결 (BYOK)",
        freeValue: "포함",
        proValue: "포함",
      },
      {
        feature: "로컬 stdio MCP 서버",
        freeValue: "포함",
        proValue: "포함",
      },
      {
        feature: "무설정 클라우드 분류·요약·번역·답장 초안",
        freeValue: "불필요 (로컬 / BYOK 가능)",
        proValue: "매니지드 클라우드 라우팅",
      },
      {
        feature: "모델 호스팅 및 API 키 관리",
        freeValue: "사용자 관리",
        proValue: "Tuulik 관리",
      },
      {
        feature: "세금 영수증 및 결제 관리 포털",
        freeValue: "—",
        proValue: "Paddle.com 제공",
      },
    ],
  },
  morBox: {
    eyebrow: "Merchant of Record · 세금 별도",
    title: "결제, 세금 계산 및 영수증 발급은 Paddle.com이 담당합니다.",
    body: "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. 표시된 USD, EUR, GBP, JPY, KRW 가격은 세금 별도이며, 적용되는 VAT / Sales Tax / JCT는 결제 시 자동 계산되어 합산됩니다.",
    linksLabel: {
      terms: "이용약관",
      privacy: "개인정보처리방침",
      refund: "환불 정책 (14일)",
      paddleTerms: "Paddle 구매자 약관",
    },
  },
  fup: {
    eyebrow: "'무제한 AI'라는 선의의 거짓말 없이",
    title: "투명한 3단계 사용량 상태, 추가 요금 없음",
    body: "호스팅 추론에는 실제 연산 비용이 발생합니다. 뒤에서 몰래 속도를 낮추는 '무제한' 문구보다 설정 화면에 세 가지 상태를 그대로 공개하는 편이 솔직합니다.",
    zones: [
      {
        label: "NORMAL",
        title: "표준 라우팅",
        detail: "일상적인 받은편지함 분류, 다국어 요약, 번역 및 답장 초안에 맞춘 기본 용량입니다.",
      },
      {
        label: "LIGHT MODE",
        title: "경량 모델 자동 전환",
        detail:
          "일시적으로 사용량이 급증해도 추가 청구 없이 경량 모델로 전환되어 계속 이용할 수 있습니다.",
      },
      {
        label: "LIMIT REACHED",
        title: "다음 주기 자동 초기화",
        detail:
          "초과 요금이 절대 발생하지 않습니다. 초기화 전까지 로컬 AI, L0 규칙, BYOK는 계속 작동합니다.",
      },
    ],
  },
  faq: {
    eyebrow: "솔직한 답변",
    title: "결제 전 꼭 물어볼 만한 질문",
    items: [
      {
        question: "Tuulik을 쓰려면 꼭 결제해야 하나요?",
        answer:
          "아니요. 데스크톱 앱, IMAP/SMTP 직접 동기화, 로컬 전문 검색, L0 규칙, 내장 로컬 AI, BYOK 및 로컬 MCP 서버는 GPL-3.0-only 라이선스로 완전 무료입니다.",
      },
      {
        question: "이미 API 키나 로컬 모델을 쓰고 있는데 결제할 필요가 있나요?",
        answer:
          "솔직히 말씀드리면 아마 필요 없을 것입니다. 기존 API 키나 로컬 모델을 ₩0으로 연결하세요. Tuulik Cloud AI는 키 관리와 모델 파일 유지를 생략하고 싶은 분만을 위한 선택지입니다.",
      },
      {
        question: "자동 갱신 구독은 어떻게 해지하나요?",
        answer:
          "영수증 이메일의 Paddle Customer Portal 링크를 이용하거나 lijunsong2@gmail.com 으로 이메일을 보내 언제든 해지할 수 있습니다. 해지 후에는 다음 결제일에 청구되지 않으며 남은 기간 동안 계속 이용할 수 있습니다.",
      },
      {
        question: "왜 결제 시 세금이 별도로 붙나요? 환불도 가능한가요?",
        answer:
          "국가별 세율이 0%에서 25%까지 크게 다르기 때문입니다. 표시 가격을 세금 별도(Tax-exclusive)로 두면 결제 시 Paddle.com이 청구 주소에 맞는 정확한 VAT / Sales Tax / JCT를 계산해 더하므로, 낮은 세율 지역 사용자가 높은 세율 지역 비용을 대신 부담하지 않습니다. 모든 Paddle 결제는 14일 환불 정책을 따릅니다.",
      },
      {
        question: "Tuulik Cloud AI를 켜면 이메일 프라이버시는 어떻게 보호되나요?",
        answer:
          "기본 로컬 모드에서는 이메일이 컴퓨터 밖으로 나가지 않습니다. 요약·번역·답장 초안을 직접 요청할 때만 해당 처리에 필요한 최소한의 마스킹된 컨텍스트가 게이트웨이 및 상위 모델로 전송되며, 서버에 메일을 저장하거나 AI 학습에 절대 사용하지 않습니다.",
      },
    ],
  },
};
