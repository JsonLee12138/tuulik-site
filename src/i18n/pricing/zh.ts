import type { PricingCopy } from "./types";

export const zhPricing: PricingCopy = {
  meta: {
    title: "定价 — Tuulik 与可选官方托管 AI",
    description:
      "Tuulik 桌面端、本地 AI、自带 API Key（BYOK）与本地 MCP 服务基于 GPL-3.0-only 永久免费。可选 Tuulik Cloud AI：中国大陆支付宝一次性时长卡 ¥9.90/月起（实付最终价、不自动续费）；海外 Paddle 订阅为税外加（结账页按地区计税、14 天退款）。",
  },
  hero: {
    eyebrow: "坦诚定价 · 开源本体永久免费",
    titleLine1: "桌面客户端永久 ¥0。",
    titleLine2: "只为省心的托管路由付费。",
    subtitle:
      "早年的 AI 邮箱收高额月费、要求你托管全部邮件，当时其实有它的道理：大模型又贵又稀缺。但现在有个简单的转折。执行变便宜了，真正稀缺的是你的判断与把关。所以客户端、本地 AI 与自带 API Key 永久 ¥0；只有当你懒得折腾 Key 和本地模型时，再按需买 Tuulik Cloud AI。",
    badges: ["海外税外加 · 结账计税", "国内时长卡不自动续费", "海外支持 14 天退款", "无超额账单"],
  },
  currencySelector: {
    autoRegionHint: "页面会根据你所在的地区自动展示对应计费方式与币种。",
    paddleHint:
      "海外标价不含当地税费，结账页由 Paddle.com（Merchant of Record）按账单地区自动计算并叠加适用 VAT / Sales Tax / JCT。",
    alipayHint:
      "中国大陆支持支付宝购买一次性时长卡（月卡 / 季卡 / 年卡），实付最终价，到期不自动扣费。",
    taxExclusiveBadge: "不含税（结账计税）",
    taxFinalBadge: "实付最终价",
  },
  freeCard: {
    badge: "免费 · GPL-3.0-only",
    title: "开源桌面版",
    cadence: "永久免费 · 无需注册官网账号",
    description:
      "直连 Gmail、Outlook、iCloud、QQ、网易 163 与任意 IMAP。邮件、凭据和最终拍板权，都留在你自己的电脑上。",
    highlights: [
      "macOS、Windows 与 Linux 全平台原生桌面客户端",
      "直连 Gmail、Outlook、iCloud、Fastmail、QQ、网易 163/126 及任意 IMAP",
      "本地 SQLite + FTS5 离线全文搜索",
      "AES-256-GCM 加密与系统钥匙串（OS Keychain）保护",
      "L0 本地规则、内置本地 AI（Laya / Qwen via llama-server）与 BYOK 自配 Key",
      "批量清理人工审批卡片与本地 stdio MCP 服务",
    ],
    cta: "免费下载 Tuulik",
  },
  proSection: {
    badge: "可选增值服务 · 托管 AI",
    title: "Tuulik Cloud AI",
    subtitle:
      "托管云端模型路由，用于智能分流、跨语言摘要、对照翻译与回复草稿。它存在的唯一理由，是帮你省掉管理 API Key 和折腾本地模型的麻烦。",
    recommendedTag: "推荐",
    subscriptionTag: "自动续费订阅",
    oneTimeTag: "一次性时长卡",
    billingCycleLabels: {
      subscription: "自动续费 · 随时可取消",
      oneTime: "固定时长 · 到期不自动续费",
    },
    savePrefix: "省",
    perMonthSuffix: "/月",
    planLabels: {
      monthly: "月付订阅",
      yearly: "年付订阅",
      pass_30: "月卡（30 天）",
      pass_90: "季卡（90 天）",
      pass_365: "年卡（365 天）",
    },
    planNotes: {
      monthly: "按月灵活订阅，自动续费，可随时取消。",
      yearly: "高频日常收发与翻译场景最划算。",
      pass_30: "固定 30 天托管 AI 额度，到期不扣费。",
      pass_90: "覆盖一整个季度的日常邮箱处理，享 9 折优惠。",
      pass_365: "全年最低月均成本，相当于约 75 折（付 9 个月用 12 个月）。",
    },
    cancelAnytimeNote:
      "海外订阅默认按周期自动续费；你随时可通过 Paddle 订单收据邮件中的 Customer Portal 或致信 lijunsong2@gmail.com 取消，取消后权益保留至当前账期结束。",
    noAutoRenewNote:
      "中国大陆支付宝为一次性时长卡，到期后不自动扣款；本地邮箱功能、本地 AI 与 BYOK 继续照常免费使用。",
    taxNoteExclusive:
      "标价不含当地税费，结账页由 Paddle.com 自动计算并叠加适用 VAT / Sales Tax / JCT。",
    taxNoteInclusive: "支付宝结账金额即为最终实付价，不另加税。",
    ctaLabel: "下载并在 Tuulik 内开通",
    ctaSubnote:
      "安装 Tuulik → 设置 › AI › Tuulik Cloud，中国大陆可通过支付宝购买时长卡或兑换码激活，海外通过 Paddle.com 结账。",
    deliveryTitle: "如何开通与激活",
    deliverySteps: [
      "下载并安装 macOS、Windows 或 Linux 版 Tuulik。",
      "打开客户端「设置 › AI › Tuulik Cloud」。",
      "中国大陆使用支付宝购买一次性时长卡（实付价，不自动续费）；海外通过 Paddle.com 结账（结账页自动计税并提供合规发票）即时生效。",
    ],
  },
  comparison: {
    heading: "哪些永久免费，托管 AI 多了什么",
    featureCol: "功能能力",
    freeCol: "免费开源版（¥0）",
    proCol: "Tuulik Cloud AI",
    rows: [
      {
        feature: "桌面客户端（macOS、Windows、Linux）",
        freeValue: "包含",
        proValue: "包含",
      },
      {
        feature: "Gmail、Outlook、iCloud、QQ、163 及 IMAP 直连",
        freeValue: "包含",
        proValue: "包含",
      },
      {
        feature: "本地 SQLite + FTS5 离线搜索与系统钥匙串加密",
        freeValue: "包含",
        proValue: "包含",
      },
      {
        feature: "L0 硬规则与人工审批确认卡片",
        freeValue: "包含",
        proValue: "包含",
      },
      {
        feature: "内置本地 AI（Laya / Qwen via llama-server）",
        freeValue: "包含",
        proValue: "包含",
      },
      {
        feature: "自带 API Key（BYOK）",
        freeValue: "包含",
        proValue: "包含",
      },
      {
        feature: "本地 stdio MCP 服务（接入 AI Agent）",
        freeValue: "包含",
        proValue: "包含",
      },
      {
        feature: "免配置云端分流、摘要、翻译与回复草稿",
        freeValue: "无需付费（可用本地/BYOK）",
        proValue: "托管云端路由",
      },
      {
        feature: "模型部署与 API Key 维护",
        freeValue: "用户自管",
        proValue: "Tuulik 官方托管",
      },
      {
        feature: "合规税务发票与自助账单入口",
        freeValue: "—",
        proValue: "海外由 Paddle.com 提供",
      },
    ],
  },
  morBox: {
    eyebrow: "Merchant of Record · 海外税外加",
    title: "海外订单、税费计算与合规发票由 Paddle.com 处理。",
    body: "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. 海外 USD / EUR / GBP / JPY / KRW 标价均为不含税价（Tax-exclusive），适用 VAT / Sales Tax / JCT 由 Paddle.com 在结账页自动计算并叠加；中国大陆地区通过支付宝提供一次性时长卡（实付最终价，不自动续费）。",
    linksLabel: {
      terms: "服务条款",
      privacy: "隐私权政策",
      refund: "退款政策（14 天）",
      paddleTerms: "Paddle 买家条款",
    },
  },
  fup: {
    eyebrow: "不做「无限 AI」的善意小谎言",
    title: "三档透明用量状态，绝无隐性扣费",
    body: "云端推理有实打实的算力成本。不少产品嘴上喊着「无限用量」，真到高频时却在后台偷偷限速降质。我们宁愿把三档状态直接摊开写在设置页里，让你始终知道发生了什么。",
    zones: [
      {
        label: "NORMAL · 正常模式",
        title: "完整云端路由",
        detail: "默认日/月额度面向日常个人收件箱的智能分流、跨语言摘要、翻译与回复草稿。",
      },
      {
        label: "LIGHT MODE · 轻量模式",
        title: "平滑降级不中断",
        detail: "当短时用量异常偏高时，会自动平滑切换至更轻量的模型继续响应，绝不额外收费。",
      },
      {
        label: "LIMIT REACHED · 达到上限",
        title: "下周期自动重置",
        detail: "无超额账单。托管调用暂停至下个周期自动恢复，本地规则、本地 AI 与 BYOK 随时可用。",
      },
    ],
  },
  faq: {
    eyebrow: "直接回答",
    title: "付费前值得问清楚的问题",
    items: [
      {
        question: "使用 Tuulik 必须付费吗？",
        answer:
          "不需要。Tuulik 桌面端、IMAP/SMTP 直连同步、本地 SQLite + FTS5 全文搜索、L0 规则、内置本地 AI、自带 API Key（BYOK）以及本地 stdio MCP 服务均基于 GPL-3.0-only 永久免费开源。",
      },
      {
        question: "我已经有 API Key 或习惯用本地模型，还需要买吗？",
        answer:
          "老实说，大概率不需要。你可以 ¥0 接入自己的 API Key 或在本地运行 Laya / Qwen 模型。Tuulik Cloud AI 只适合不想折腾模型文件与 Key 维护的人。",
      },
      {
        question: "中国大陆时长卡和海外订阅有什么区别？怎么取消？",
        answer:
          "中国大陆使用支付宝购买一次性时长卡（月卡 ¥9.90 / 季卡 ¥26.90 / 年卡 ¥89.00），无自动续费，到期后不扣款。海外市场使用 Paddle.com 自动续费订阅，可随时通过订单收据邮件中的 Customer Portal 或致信 lijunsong2@gmail.com 取消。",
      },
      {
        question: "海外价格为什么结账时再算税？支持退款吗？",
        answer:
          "各国税率差异很大（从 0% 到 25% 不等）。海外 5 币种统一采用税外加（Tax-exclusive），由 Paddle.com 在结账页按账单地址精准叠加当地 VAT / Sales Tax / JCT 并开具合规发票，避免低税区用户变相补贴高税区。中国大陆支付宝时长卡为实付最终价。海外 Paddle 订单遵循 14 天退款政策（与 Paddle Buyer Terms 一致）；国内时长卡如遇重复扣款或无法激活，请邮件联系 lijunsong2@gmail.com。",
      },
      {
        question: "开启 Tuulik Cloud AI 后，我的邮件隐私怎么保障？",
        answer:
          "默认本地模式下邮件不会离开你的电脑。仅当你主动开启并触发某次托管 AI 分析、翻译或草稿请求时，完成该请求所需的最小化脱敏上下文才会发送至托管网关与上游推理模型；服务端不留存你的邮件，也绝不用于模型训练，严格遵守 Google API Services User Data Policy（Limited Use）。",
      },
    ],
  },
};
