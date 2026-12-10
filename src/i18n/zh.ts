import type { SiteCopy } from "./types";

export const zh: SiteCopy = {
  locale: "zh",
  localeLabel: "中文",
  htmlLang: "zh-CN",
  meta: {
    homeTitle: "Tuulik (风铃) — 隐私优先的跨平台智能邮件客户端",
    homeDescription:
      "开源、本地优先的桌面端智能邮件客户端（macOS / Windows / Linux）。纯 Rust 无头后台守护进程、风铃三档通知、本地规则蒸馏与安全的 MCP Agent 控制。",
    downloadTitle: "下载 Tuulik — macOS、Windows 与 Linux 桌面端安装包",
    downloadDescription:
      "获取 Tuulik 最新桌面端安装包（macOS Apple Silicon / Intel、Windows、Linux）与 SHA-256 校验文件；移动端（iOS / Android）正在规划开发中。",
    changelogTitle: "更新日志 — Tuulik 版本发布记录",
    changelogDescription: "Tuulik 桌面端版本发布历史、协议修复与架构演进记录。",
    privacyTitle: "隐私权政策 — Tuulik",
    privacyDescription:
      "Tuulik 隐私权政策与 Google API Services User Data Policy（Limited Use 受限使用）合规声明：本地优先存储、系统钥匙串加密、零云端中转。",
    termsTitle: "服务条款 — Tuulik",
    termsDescription: "Tuulik 桌面端邮件客户端开源许可（GPL-3.0）与服务条款说明。",
    demoTitle: "在线交互体验 — Tuulik 风铃桌面端工作台",
    demoDescription:
      "直接在浏览器中体验完整的 Tuulik 多账号三栏工作台、风铃分级通知、AI 分类蒸馏与 driver.js 交互式导览。",
    keywords:
      "Tuulik, tuulik, 风铃邮箱, AI 邮件客户端, Rust 邮件客户端, 隐私邮箱, Tauri 邮箱, Gmail OAuth 客户端, MCP 邮件服务器",
    ogImageAlt: "Tuulik (风铃) — 隐私优先的跨平台智能邮件客户端",
    applicationSubCategory: "电子邮件与效率客户端",
    alternateNames: ["tuulik", "Tuulik Mail", "风铃"],
    featureList: [
      "纯 Rust 无头后台守护进程（关闭窗口零 WebView 内存驻留）",
      "风铃三档智能通知（即时、摘要、静默）",
      "本地优先分层 AI 分拣与零 Token 确定性规则蒸馏",
      "系统钥匙串单根密钥 + AES-256-GCM 加密本地凭据库",
      "内置 stdio MCP 服务器与高风险操作分批确认门禁",
    ],
  },
  nav: {
    logoAlt: "Tuulik 图标",
    home: "概览",
    capabilities: "核心架构",
    safety: "隐私与安全",
    download: "下载",
    changelog: "更新日志",
    privacy: "隐私政策",
    demo: "在线体验",
    installCta: "下载客户端",
    themeToDark: "切换深色模式",
    themeToLight: "切换浅色模式",
    menu: "切换导航菜单",
  },
  hero: {
    eyebrowPrefix: "开源软件 · GPL-3.0",
    eyebrowTech: "Rust 守护进程 + Tauri v2",
    headlineLine1: "只在真正重要时",
    headlineLine2: "清脆响起的风铃邮箱。",
    subcopy:
      "Tuulik（风铃）是一款安静、本地优先的开源桌面智能邮件客户端，支持直连 Gmail 与各大国内外 IMAP 邮箱。纯 Rust 后台守护进程在本地同步邮件并加密保存 OAuth 凭据，将重复杂讯蒸馏为零成本本地规则——当前提供桌面端，移动端正在规划中。",
    primaryCta: "下载桌面端",
    secondaryCta: "查看 GitHub",
    privacyCta: "隐私权政策",
    termsCta: "服务条款",
    platformNote:
      "桌面端现已可用（macOS · Windows · Linux）· 移动端（iOS / Android）基于跨平台 Rust 内核规划中",
  },
  sandbox: {
    windowTitle: "Tuulik · 风铃工作台",
    daemonBadge: "模拟数据 · 本地安全沙箱",
    startTourBtn: "开始交互导览",
    fullscreenBtn: "全屏体验",
    backToSiteBtn: "返回官网",
    tourBannerLabel: "1:1 真实桌面端界面 · 本地模拟邮箱数据",
    mobileLaunchHint: "前往全屏交互工作台，体验多账号邮箱目录与 driver.js 导览",
    queuesLabel: "风铃队列",
    accountsLabel: "已连邮箱",
    localNote: "全程在本地设备完成 · 零云端中转",
    verdictLabel: "本地分拣判定",
    accounts: [
      { name: "Gmail", protocol: "XOAUTH2" },
      { name: "网易 163", protocol: "RFC 2971" },
      { name: "QQ 邮箱", protocol: "Mod UTF-7" },
    ],
    tiers: {
      instant: {
        label: "即时响铃",
        badge: "立即提醒",
        ruleLabel: "L0 确定性规则 + L1 本地 ONNX",
        summary: "重要联系人来信、项目紧急协作与关键系统告警第一时间触达。",
        messages: [
          {
            from: "Alice Chen（设计负责人）",
            account: "Gmail",
            subject: "Re: Q1 桌面端发布清单与架构确认",
            snippet: "周五里程碑前方便确认一下 IMAP 文件夹同步细节吗？",
            body: "你好，周五例会前能否帮忙确认桌面端 IMAP 文件夹同步的最终检查清单？Tuulik 通过本地 L0 联系人规则在 0.4ms 内完成判定并立即响铃提醒，全程未调用任何云端模型。",
            tag: "重要联系人 · 即时",
            pipeline: "L0 规则",
            time: "刚刚",
          },
          {
            from: "Sentry 监控告警",
            account: "网易 163",
            subject: "已恢复：同步工作节点延迟波动 (#412)",
            snippet: "各区域 IMAP 工作节点响应延迟已恢复至 18ms。",
            body: "事件 #412 已自动恢复，当前响应延迟稳定在 18ms。由 tuulik-daemon 通过网易 163 IMAP IDLE 长连接实时推送至本地收件箱。",
            tag: "运维告警 · 即时",
            pipeline: "L0 规则",
            time: "4 分钟前",
          },
        ],
      },
      digest: {
        label: "平静摘要",
        badge: "定时汇总",
        ruleLabel: "L1 Laya ONNX / L2 批处理",
        summary: "工作进展、部署回执与协作动态汇总成安静摘要，不打断专注。",
        messages: [
          {
            from: "Linear",
            account: "Gmail",
            subject: "Tuulik · 4 个任务已流转至待审阅",
            snippet: "OAuth 本地回环授权、同步游标保护与构建门禁...",
            body: "过去一小时共有 4 个项目议题更新状态至待审阅。端侧 L1 Laya ONNX 将该类协作通知判定为「平静摘要」，在预设阅读窗口统一呈现。",
            tag: "协作 · 摘要",
            pipeline: "L1 ONNX",
            time: "18 分钟前",
          },
          {
            from: "Cloudflare",
            account: "QQ 邮箱",
            subject: "Worker 部署成功：tuulik-site",
            snippet: "自定义域名与边缘 HTTPS 证书已生效。",
            body: "tuulik.jsonlee12138.com 生产环境构建并发布完成。已自动归入工程基础设施摘要队列，不弹出桌面打断提醒。",
            tag: "基础设施 · 摘要",
            pipeline: "L1 ONNX",
            time: "1 小时前",
          },
        ],
      },
      silent: {
        label: "静默归档",
        badge: "已蒸馏 · 0 Token",
        ruleLabel: "自动蒸馏 L0 发件人规则",
        summary: "周期性订阅周报与推广账单静默归档，越用越快且零 Token 消耗。",
        messages: [
          {
            from: "Weekly Rust Digest",
            account: "Gmail",
            subject: "Issue #590 — 零拷贝 IMAP 解析与 Tokio 实践",
            snippet: "已静默归入订阅周报，方便周末统一阅读。",
            body: "该技术周刊命中了从你过往两次操作中自动蒸馏出的 L0 发件人规则——全程零网络请求、零 Token 消耗即可安静归档。",
            tag: "技术周报 · 静默",
            pipeline: "L0 蒸馏",
            time: "3 小时前",
          },
          {
            from: "云服务账单通知",
            account: "网易 163",
            subject: "本月账单明细与优惠活动通知",
            snippet: "命中本地蒸馏规则，静默归档并支持批量审阅清理。",
            body: "来自重复发件人的营销通知已由本地 L0 规则直接拦截为静默，并保留在待审阅整理队列中，未经确认绝不永久删除。",
            tag: "推广通知 · 静默",
            pipeline: "L0 蒸馏",
            time: "5 小时前",
          },
        ],
      },
    },
    metrics: [
      { label: "后台 WebView 内存", value: "0 MB" },
      { label: "凭据库加密", value: "AES-256-GCM" },
      { label: "本地全文检索", value: "SQLite FTS5" },
      { label: "移动端内核", value: "Flutter 就绪" },
    ],
  },
  capabilities: {
    sectionEyebrow: "核心架构",
    sectionTitle: "先有纯粹的 Rust 引擎，再有克制的桌面界面。",
    sectionSubtitle:
      "关闭桌面窗口即彻底销毁 WebView，释放全部前端内存。后台收信、凭据加密、规则蒸馏与 MCP 工具链完全沉淀在纯 Rust 内核中，为桌面端与未来移动端共享。",
    daemon: {
      eyebrow: "无头后台守护进程",
      title: "关闭窗口后零 WebView 内存驻留",
      description:
        "tuulik-daemon 原生运行于 macOS、Windows 与 Linux 后台，持续维持 RFC 2177 IMAP IDLE 长连接、休眠唤醒恢复与系统原生通知，无需常驻任何浏览器内核。",
      bullets: [
        "关闭主窗口立即销毁 WebView，仅留轻量 Rust 后台收信服务",
        "三端统一自启动与托盘适配器（launchd / systemd --user / Windows Run）",
        "基于 SQLite 的增量 UIDVALIDITY 与 modseq 同步断点保护",
      ],
      specs: [
        { label: "本地存储", value: "SQLite + FTS5（10 张核心表）" },
        { label: "本地通信", value: "Unix Socket / Windows 命名管道" },
        { label: "收信引擎", value: "IMAP IDLE + 有界历史回填" },
      ],
    },
    aiPipeline: {
      eyebrow: "分层本地 AI 与规则蒸馏",
      title: "越用越快、越用越省的本地分拣管线",
      description:
        "新邮件优先匹配确定性本地规则；你每次对通知档位或分类的纠偏都会自动蒸馏为 L0 规则，让重复邮件彻底摆脱对云端大模型的依赖。",
      bullets: [
        "L0 确定性规则微秒级本地执行，零网络请求与零 Token 成本",
        "L1 本地 ONNX 决策模型（Laya）进程内推理，无需安装 Python",
        "按需启用 L2 生成式槽位，支持自备 OpenAI 兼容接口或本地 AI CLI",
      ],
      stages: [
        { code: "L0", name: "本地规则", detail: "自动蒸馏发件人与特征规则", cost: "0 Token" },
        { code: "L1", name: "Laya ONNX", detail: "进程内轻量决策分类模型", cost: "纯本地推理" },
        { code: "L2", name: "生成式槽位", detail: "按需摘要与智能回复草稿", cost: "用户自备配置" },
      ],
    },
    providers: {
      eyebrow: "国内外邮局协议适配",
      title: "海外 OAuth2 与国内邮局古怪细节一次搞定",
      description: "内置国内外主流邮局专属协议适配器，直连官方服务器，无需任何第三方云端中转。",
      bullets: [
        "Gmail / Outlook 原生支持浏览器授权登录（本地回环回调）与应用专用密码",
        "网易 163/126 自动下发 RFC 2971 IMAP ID；QQ 邮箱完整适配 Modified UTF-7 与并发上限",
        "开箱兼容 iCloud、Fastmail、阿里邮箱、飞书邮箱、新浪邮箱与自建 TLS 邮局",
      ],
      list: [
        { name: "Gmail / Workspace", auth: "浏览器授权登录 / 应用密码", note: "XOAUTH2 · 标签" },
        { name: "Outlook / M365", auth: "浏览器授权登录 / 应用密码", note: "Office365 IMAP" },
        { name: "网易 163 / 126", auth: "RFC 2971 + 客户端授权码", note: "自动 IMAP ID" },
        { name: "QQ / Foxmail", auth: "Modified UTF-7 + 授权码", note: "连接并发保护" },
        { name: "iCloud / Fastmail", auth: "App 专用密码", note: "标准 TLS" },
        { name: "企业邮局", auth: "阿里 / 飞书 / 自建 IMAP", note: "StartTLS / SSL" },
      ],
    },
    platforms: {
      eyebrow: "桌面端与移动端规划",
      title: "桌面端已就绪，移动端蓄势待发。",
      description:
        "Tuulik 的三大核心 Crate（tuulik-core、tuulik-mail、tuulik-ai）完全剥离桌面 GUI 与 Tauri 依赖，可在不重写邮箱协议与加密逻辑的前提下直接驱动移动端。",
      desktop: {
        badge: "现已发布",
        title: "桌面端（macOS · Windows · Linux）",
        summary:
          "原生 Tauri v2 桌面壳搭配无头 tuulik-daemon、系统钥匙串密钥保护与本地 FTS5 全文检索引擎。",
        targets: [
          "macOS Apple Silicon & Intel（.dmg / .zip）",
          "Windows x64 & ARM64（.exe / .msi）",
          "Linux x64 & ARM64（.AppImage / .deb / .rpm）",
        ],
      },
      mobile: {
        badge: "规划开发中",
        title: "移动端（iOS & Android）",
        summary:
          "后续将基于 Flutter + Rust FFI 直接复用现有跨平台核心库，延续本地优先同步与端侧凭据加密体验。",
        targets: [
          "直接复用 tuulik-core / tuulik-mail / tuulik-ai 核心库",
          "对接 iOS Keychain 与 Android Keystore 原生安全存储",
          "零云端中转的端侧收信与风铃通知",
        ],
      },
    },
  },
  safety: {
    eyebrow: "隐私与安全",
    title: "你的邮件与授权令牌，绝不经过 Tuulik 的任何服务器。",
    subtitle:
      "全部邮件数据、检索索引与加密凭据均保存在用户本地设备中；高风险删除与 AI 工具调用默认失效关闭（Fail-Closed）。",
    privacyLinkLabel: "阅读完整《隐私权政策》与 Google 受限使用合规声明 →",
    termsLinkLabel: "查看《服务条款》 →",
    items: [
      {
        code: "钥匙串加密",
        title: "单根密钥本地加密库",
        detail:
          "LazyCredentialStore 仅在系统钥匙串写入一条 32 字节根密钥；各邮箱 OAuth 令牌与授权码均通过 HMAC-SHA256 派生子密钥 + AES-256-GCM 绑定用户身份加密落盘，并在内存释放时清零。",
      },
      {
        code: "直连服务端",
        title: "零云端中转、零遥测埋点",
        detail:
          "Tuulik 直接从你的电脑通过 TLS 连接邮箱服务器。我们不设任何云端数据库、埋点上报或广告追踪。",
      },
      {
        code: "人工确认门禁",
        title: "标记审阅后清理（Mark-and-Review）",
        detail:
          "AI 建议清理的邮件会先进入审阅队列并受发件人白名单保护；永久删除等破坏性操作必须经人工确认并触发系统身份验证。",
      },
    ],
    mcp: {
      eyebrow: "内置 MCP 服务器",
      title: "L1 → L3 三级 Agent 权限门禁",
      description:
        "通过标准 stdio JSON-RPC 2.0 向 AI 编程助手安全开放本地邮件检索与分拣能力，支持 --read-only 只读隔离与分批审批。",
      tiers: [
        {
          level: "L1",
          badge: "只读安全",
          title: "检索、摘要与上下文读取",
          summary:
            "始终可用且不修改任何状态。Agent 可检索本地 FTS5 索引或读取邮件摘要，绝不会接触原始密码或令牌。",
          tools: ["search_messages", "list_accounts", "get_thread_summary"],
          sampleJson: `{\n  "tool": "search_messages",\n  "tier": "L1_READ_ONLY",\n  "args": { "query": "2026 发票", "limit": 10 }\n}`,
        },
        {
          level: "L2",
          badge: "可逆写 · 全审计",
          title: "智能分类与状态整理",
          summary: "启用 --read-only 时自动禁用。每次分类、归档或草稿操作都会记录本地审计日志。",
          tools: ["classify_message", "archive_messages", "create_draft"],
          sampleJson: `{\n  "tool": "classify_message",\n  "tier": "L2_REVERSIBLE",\n  "args": { "messageId": "msg_94a2", "tier": "digest" }\n}`,
        },
        {
          level: "L3",
          badge: "分批审批 · 失效关闭",
          title: "高风险与不可逆操作",
          summary:
            "绝不静默执行。发信与永久清理操作强制进入 pending_batch_review 队列，等待人工审阅窗口与系统生物识别验证。",
          tools: ["queue_cleanup_batch", "send_approved_reply"],
          sampleJson: `{\n  "tool": "queue_cleanup_batch",\n  "tier": "L3_PENDING_APPROVAL",\n  "status": "awaiting_os_auth"\n}`,
        },
      ],
    },
  },
  installBand: {
    eyebrow: "立即体验",
    title: "让桌面端收件箱重回安静。",
    subtitle:
      "基于 GPL-3.0 完全开源。下载适用于 macOS、Windows 或 Linux 的最新版安装包，附带完整 SHA-256 校验。",
    downloadPageBtn: "前往下载桌面端",
    changelogBtn: "查看更新日志",
    privacyBtn: "查看隐私政策",
  },
  downloadPage: {
    eyebrow: "桌面端发行版",
    title: "下载 Tuulik",
    subtitle:
      "提供 macOS、Windows 与 Linux 原生桌面安装包。移动端（iOS / Android）将在后续基于同一 Rust 内核推出。",
    channelStable: "正式版",
    channelBeta: "Beta 预览版",
    publishedLabel: "发布于",
    recommendedBadge: "推荐你的当前设备",
    detectedLabel: "识别结果",
    downloadBtn: "立即下载",
    otherFormatsLabel: "同架构其他安装包格式",
    allPlatformsToggleShow: "展开全部平台与架构矩阵",
    allPlatformsToggleHide: "收起全部平台矩阵",
    verifyTitle: "校验安装包完整性",
    verifyBody:
      "每个 Tuulik 发行版均在 GitHub Releases 随附单包 `.sha256` 文件以及汇总校验清单 `SHA256SUMS`。",
    checksumBtn: "下载 SHA256SUMS",
    releaseNotesBtn: "前往 GitHub Release",
    noArtifacts: "该通道暂未发布安装包。",
    mobileRoadmapTitle: "移动端应用（iOS & Android）",
    mobileRoadmapBadge: "规划中 · 共享 Rust 内核",
    mobileRoadmapBody:
      "Tuulik 当前仅发布桌面端。核心库（tuulik-core、tuulik-mail、tuulik-ai）已实现 100% 跨平台无 GUI 耦合，后续将基于 Flutter 推出 iOS 与 Android 客户端。",
    mobileTargets: [
      "iOS（iPhone / iPad）— 规划基于 Flutter + Rust FFI 构建",
      "Android — 规划基于 Flutter + Rust FFI 构建",
    ],
    sourceLabels: {
      "client-hints": "浏览器 Client Hints",
      ua: "User-Agent",
      webgl: "WebGL GPU 探测",
      default: "默认推断",
    },
    archLabels: {
      aarch64: "ARM64 / Apple Silicon",
      x86_64: "x86_64（64 位）",
      universal: "通用架构",
    },
  },
  changelogPage: {
    eyebrow: "版本历史",
    title: "更新日志",
    subtitle: "桌面端版本演进、协议修复与特性里程碑（同步自 GitHub Releases）。",
    liveSyncedBadge: "已实时同步 GitHub Releases",
    bundledBadge: "构建快照数据",
    prereleaseBadge: "Beta",
    stableBadge: "正式版",
    viewOnGithub: "在 GitHub 查看发行页",
    emptyState: "暂无更新记录。",
    sectionLabels: {
      features: "新特性",
      fixes: "问题修复",
      improvements: "更新要点",
    },
  },
  privacyPage: {
    eyebrow: "隐私与合规",
    title: "隐私权政策",
    subtitle:
      "详细说明 Tuulik 桌面邮件客户端如何在你的本地设备上访问、使用、存储、保留和删除邮箱与 Google 账号数据。",
    effectiveDate: "最近更新：2026 年 12 月 10 日",
    limitedUseBadge: "遵守 Google API Services User Data Policy（Limited Use）",
    tocTitle: "目录",
    sections: [
      {
        id: "overview",
        heading: "1. 概述、应用主体与本地优先架构",
        paragraphs: [
          "本隐私权政策适用于开源桌面邮件客户端 Tuulik 及其官方网站 https://tuulik.jsonlee12138.com/（服务条款：https://tuulik.jsonlee12138.com/terms/），由开发者 JsonLee12138（联系邮箱：lijunsong2@gmail.com）维护。Tuulik 当前向 macOS、Windows 与 Linux 桌面端用户公开提供下载（iOS / Android 移动端正在规划中），访问本官网查看产品功能、下载安装包与阅读隐私政策完全公开，无需登录账号。",
          "Tuulik 在你的本地计算机直接运行，并通过加密 TLS/SSL 连接直连你的邮箱服务商。Tuulik 不运营任何云端邮箱代理服务器、统计分析服务、广告追踪网络或存储你邮件与授权凭据的远程数据库。",
        ],
      },
      {
        id: "google-data-accessed",
        heading: "2. 访问与处理的 Google 用户数据范围",
        paragraphs: [
          "当你选择通过 Google OAuth 2.0 登录 Gmail 或 Google Workspace 邮箱时，Tuulik 仅申请作为桌面邮件客户端运行所必需的最小权限：",
        ],
        bullets: [
          "`openid` 与 `email`（`https://www.googleapis.com/auth/userinfo.email`）：读取你授权的 Google 账号主邮箱地址与账号标识，用于在客户端中标注展示该邮箱账户。",
          "`https://mail.google.com/`：原生桌面邮件客户端通过 IMAP 与 SMTP XOAUTH2 协议同步文件夹与标签、下载邮件头/正文/附件、建立本地检索以及代为收发和整理邮件所必需的标准权限。",
          "不收集的数据范围：Tuulik 不申请也不读取 Google 通讯录、日历、云端硬盘、相册、浏览器历史或广告标识。",
        ],
      },
      {
        id: "how-data-is-used",
        heading: "3. 使用目的与 Google API 服务条款合规声明",
        paragraphs: [
          "Tuulik 获取的 Google 用户数据仅用于在你的设备本地实现面向用户的核心邮箱功能，并严格遵守《Google API 服务条款》（Google APIs Terms of Service）：",
        ],
        bullets: [
          "在你的本地设备与 Google IMAP/SMTP 服务器之间同步邮件文件夹、会话、标签状态、附件与草稿。",
          "在你的设备本地构建 SQLite + FTS5 全文检索索引，支持快速离线搜索邮件。",
          "严格根据你的明确操作指令执行写信、回复、转发、归档、星标、已读标记及人工确认后的批量整理。",
          "通过本机确定性规则或本地模型将收件通知分为即时、摘要或静默三档。",
          "禁止用途承诺：Tuulik 仅用于处理文本/电子邮件往来。绝不将 Google 用户数据用于定向广告、数据售卖、信用评估、通用 AI/大模型训练，也绝不用于生成任何合成媒体或 AI NCII（未经同意的私密图像）。",
        ],
      },
      {
        id: "storage-security",
        heading: "4. 本地数据存储与加密保护机制",
        paragraphs: [
          "所有同步的邮件元数据、本地全文索引、附件缓存与正文仅保存在你设备本机的应用数据目录（`tuulik.db` SQLite 数据库）中。",
          "OAuth 2.0 访问令牌、刷新令牌及客户端凭据均使用基于操作系统原生钥匙串（macOS Keychain、Windows Credential Manager 或 Linux Secret Service）单条 32 字节根密钥派生的 HMAC-SHA256 子密钥，结合 AES-256-GCM 与用户身份绑定 AAD 加密存储于本机，且在内存释放时自动清零（zeroize）。",
        ],
      },
      {
        id: "sharing-ai",
        heading: "5. 数据共享、第三方传输与可选 AI 服务说明",
        paragraphs: [
          "Tuulik 绝不向广告商、数据经纪商、分析服务商或任何第三方出售、出租、披露或共享你的邮件内容与 Google 用户数据。",
          "默认启用的端侧规则过滤（L0）与本地 ONNX 决策模型（L1 Laya）完全离线运行于你的本机。仅当你主动在设置中配置外部生成式 AI 接口或本地 AI CLI 并显式触发某封邮件的摘要/草稿辅助时，该单次请求所需内容才会从你的设备直接发往你自选的端点。Tuulik 从不在开发者服务器留存 Google 用户数据，也不将其用于训练任何 AI 或机器学习模型。",
        ],
      },
      {
        id: "limited-use",
        heading: "6. Google API 服务用户数据政策（受限使用声明）",
        paragraphs: [
          "Tuulik 对从 Google API 接收到的任何信息的使用及向其他应用的传输，均严格遵守《Google API 服务用户数据政策》（Google API Services User Data Policy），包括其中的受限使用（Limited Use）要求。",
        ],
        link: {
          label: "查看 Google API 服务用户数据政策原文",
          href: "https://developers.google.com/terms/api-services-user-data-policy",
        },
      },
      {
        id: "retention-deletion",
        heading: "7. 数据保留期限、本地删除与撤销授权",
        paragraphs: [
          "数据保留政策：由于全部邮件缓存与令牌仅保存在用户本机，Tuulik 在开发者服务器上不保留任何用户数据（零云端留存）。本地数据仅在账号仍保留于客户端期间保存于你的电脑，一旦移除账号或清除本地目录即彻底删除。",
          "你随时可以通过以下任意方式彻底删除数据或撤销授权：",
        ],
        bullets: [
          "客户端内移除账号：在 Tuulik 设置中删除对应 Gmail 账号，会立即删除加密后的本地 OAuth 令牌及 `tuulik.db` 中对应的全部邮件缓存与索引。",
          "手工清理本地目录：删除 Tuulik 的本地应用数据目录即可彻底清除所有离线缓存与凭据文件。",
          "撤销 Google 账号授权：随时访问 Google 账号权限管理页面（https://myaccount.google.com/permissions）撤销 Tuulik 的访问权限，或致信 lijunsong2@gmail.com 获取协助。",
        ],
        link: {
          label: "前往 Google 账号权限管理撤销授权",
          href: "https://myaccount.google.com/permissions",
        },
      },
      {
        id: "scope-contact",
        heading: "8. 平台范围、政策更新与联系方式",
        paragraphs: [
          "Tuulik 当前发布桌面端应用（macOS、Windows、Linux）。后续推出的移动端（iOS 与 Android）将延续相同的本地优先加密架构并继续受本隐私权政策约束。如本政策有实质更新，将在 https://tuulik.jsonlee12138.com/privacy/ 页面公布并更新修订日期。",
          "如对本隐私权政策、Google API 数据处理或隐私权利有任何疑问，请通过 lijunsong2@gmail.com 联系开发者 JsonLee12138。",
        ],
        link: {
          label: "发送邮件至 lijunsong2@gmail.com",
          href: "mailto:lijunsong2@gmail.com",
        },
      },
    ],
  },
  termsPage: {
    eyebrow: "法律条款",
    title: "服务条款",
    subtitle: "适用于使用 Tuulik 桌面端软件及本官方网站的条款说明。",
    effectiveDate: "最近更新：2026 年 12 月 9 日",
    sections: [
      {
        id: "license",
        heading: "1. 开源许可协议",
        paragraphs: [
          "Tuulik 桌面端应用程序与 Rust 核心库依据 GNU General Public License v3.0（GPL-3.0-only）协议开源。你可以按照 GPL-3.0 协议的条款自由查阅、编译、修改与分发源代码。",
        ],
      },
      {
        id: "user-responsibility",
        heading: "2. 本地运行与用户责任",
        paragraphs: [
          "Tuulik 在你的本地设备运行，并由你的设备直接连接第三方邮箱服务商（如 Gmail、Outlook、iCloud、网易邮箱、QQ 邮箱等）及你自行配置的 AI 服务。",
          "你有责任妥善保管本地设备安全、遵守所连接邮箱服务商的使用规范，并在执行永久删除或发送邮件等不可逆操作前进行核对确认。",
        ],
      },
      {
        id: "beta-disclaimer",
        heading: "3. 预览版与免责声明",
        paragraphs: [
          "本软件按「现状」（AS IS）提供，不附带任何明示或暗示的担保。早期 Beta 版本迭代较快，重要往来邮件建议始终在邮箱服务商服务端保留备份。",
        ],
      },
      {
        id: "contact",
        heading: "4. 联系方式",
        paragraphs: [
          "关于服务条款或 Tuulik 项目的任何问题，欢迎发送邮件至 lijunsong2@gmail.com 或在 GitHub Issues（https://github.com/JsonLee12138/Tuulik/issues）提交反馈。",
        ],
      },
    ],
  },
  footer: {
    logoAlt: "Tuulik 标志",
    etymologyTitle: "Tuulik · 风铃",
    etymologyBody:
      "灵感源自爱沙尼亚语“风车 / 风铃”——风起时只在真正重要的时刻清脆响起，其余时间留给安静与专注。",
    groups: {
      product: "产品",
      legal: "隐私与条款",
      community: "开源社区",
    },
    links: {
      download: "下载桌面端",
      changelog: "更新日志",
      privacy: "隐私权政策",
      terms: "服务条款",
      github: "Tuulik 客户端仓库",
      siteRepo: "官网仓库",
      releases: "发行版",
      issues: "问题反馈",
      email: "lijunsong2@gmail.com",
    },
    license: "基于 GPL-3.0 开源 · Rust & Tauri 驱动 · 现已支持桌面端，移动端规划中",
  },
};
