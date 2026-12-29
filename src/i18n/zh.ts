import type { SiteCopy } from "./types";

export const zh: SiteCopy = {
  locale: "zh",
  localeLabel: "简体中文",
  localeShortLabel: "中文",
  htmlLang: "zh-CN",
  meta: {
    homeTitle: "Tuulik (风铃) — 安静的邮箱，懂你的本地 AI",
    homeDescription:
      "免费开源的桌面邮件客户端，内置本地 AI，支持 Gmail、Outlook、iCloud、QQ 邮箱、网易 163/126 与任意 IMAP。自动归类重要与杂音、摘要与跨语翻译、起草回复，写操作先经你确认；邮件只保存在你的电脑上。",
    downloadTitle: "下载 Tuulik — macOS、Windows 与 Linux 桌面端安装包",
    downloadDescription:
      "下载 Tuulik 最新桌面端安装包（macOS Apple 芯片 / Intel、Windows、Linux）并查看安装步骤与 SHA-256 校验文件；移动端正在规划中。",
    changelogTitle: "更新日志 — Tuulik 版本发布记录",
    changelogDescription: "Tuulik 桌面端版本发布历史与功能更新记录，同步自 GitHub。",
    privacyTitle: "隐私权政策 — Tuulik",
    privacyDescription:
      "Tuulik 隐私权政策与 Google API Services User Data Policy（Limited Use 受限使用）合规声明：本地优先存储、系统钥匙串加密、零邮件中转、可关闭的脱敏崩溃诊断。",
    termsTitle: "服务条款 — Tuulik",
    termsDescription:
      "Tuulik 桌面端开源许可（GPL-3.0-only）、可选 Tuulik Cloud AI 服务条款、Paddle Merchant of Record 声明与公平使用政策。",
    refundTitle: "退款政策（14 天） — Tuulik",
    refundDescription:
      "可选 Tuulik Cloud AI 的 14 天退款政策与订阅取消规则，订单由 Paddle.com 处理。",
    sponsorTitle: "赞助开源项目 — Tuulik",
    sponsorDescription:
      "自愿赞助支持 GPL-3.0 开源桌面邮件客户端 Tuulik 的持续开发；与 Tuulik Cloud AI 商业计费及 Paddle 完全隔离。",
    keywords:
      "Tuulik, tuulik, 风铃邮箱, AI 邮件客户端, 本地 AI 邮箱, 邮件翻译, Gmail 客户端, QQ 邮箱电脑版, 163 邮箱客户端, Outlook 客户端, 免费邮件客户端, 隐私邮箱, 桌面邮件客户端",
    ogImageAlt: "Tuulik (风铃) — 安静的邮箱，懂你的本地 AI",
    applicationSubCategory: "电子邮件与效率客户端",
    alternateNames: ["tuulik", "Tuulik Mail", "风铃"],
    featureList: [
      "三档风铃通知：即时提醒、平静摘要、静默归档，点一次就在本地记住",
      "跨语邮件摘要、对照翻译与可编辑回复草稿",
      "批量清理与归档删除必须先经过你的确认卡片",
      "支持 Gmail、Outlook、iCloud、QQ、网易 163、飞书等邮箱",
      "桌面端免费开源，自带本地 AI 与系统钥匙串加密",
    ],
  },
  nav: {
    logoAlt: "Tuulik 图标",
    home: "首页",
    features: "功能",
    pricing: "定价",
    safety: "隐私与安全",
    download: "下载",
    changelog: "更新日志",
    privacy: "隐私政策",
    installCta: "下载",
    languageLabel: "语言",
    sponsorLabel: "赞助开源",
    sponsorTooltip: "请作者喝杯咖啡",
    themeToDark: "切换深色模式",
    themeToLight: "切换浅色模式",
    menu: "切换导航菜单",
  },
  hero: {
    headline: "安静的邮箱，懂你的本地 AI。",
    subcopy:
      "把 Gmail、Outlook、iCloud、QQ、163 等邮箱收进一个安静的桌面应用。自动分辨重要邮件与杂音，帮你摘要、翻译外语长信并起草回复；归档和删除永远先经你确认。客户端免费开源，支持本地 AI 免费使用，邮件只保存在你的电脑上。",
  },
  smartDownload: {
    defaultLabel: "下载 Tuulik",
    forOsLabel: {
      macos: "下载 macOS 版",
      windows: "下载 Windows 版",
      linux: "下载 Linux 版",
    },
    archLabels: {
      macos: {
        aarch64: "Apple 芯片",
        x86_64: "Intel",
      },
      windows: {
        aarch64: "ARM64",
        x86_64: "x64",
      },
      linux: {
        aarch64: "ARM64",
        x86_64: "x64",
      },
    },
    macosNotice: {
      title: "macOS 首次打开小提示",
      body: "macOS 版暂未经过 Apple 公证。拖进「应用程序」后如提示无法打开，在终端运行一次即可：",
      command: "xattr -dr com.apple.quarantine /Applications/Tuulik.app",
      copyLabel: "复制命令",
      copiedLabel: "已复制",
      guideLabel: "安装说明",
      dismissLabel: "关闭",
    },
  },
  home: {
    titleStrip: {
      otherPlatforms: "其他平台与安装说明",
    },
    demo: {
      windowTitle: "Tuulik · 风铃邮箱",
      sampleBadge: "交互演示 · 示例数据",
      restartTour: "重新开始引导",
      desktopOnlyNote: "在电脑上打开即可体验完整交互演示",
      posterAlt: "Tuulik 桌面客户端界面：左侧为邮箱目录，中间为智能分级邮件列表，右侧为阅读窗口",
    },
    providers: {
      title: "直连你常用的邮箱",
      subtitle: "官方协议加密直连，不转发、不经手第三方服务器。",
      moreNote: "同时支持 Yahoo Mail、Naver Mail、新浪邮箱、139 邮箱及任意标准 IMAP 邮箱。",
      items: [
        { id: "gmail", label: "Gmail" },
        { id: "outlook", label: "Outlook" },
        { id: "icloud", label: "iCloud" },
        { id: "qq", label: "QQ 邮箱" },
        { id: "netease_163", label: "网易 163 / 126" },
        { id: "feishu", label: "飞书" },
        { id: "alimail_qiye", label: "阿里邮箱" },
        { id: "fastmail", label: "Fastmail" },
        { id: "custom", label: "任意 IMAP" },
      ],
    },
    features: {
      title: "真正帮上忙的 AI，没有多余的打扰。",
      subtitle: "为每天处理大量邮件的人设计——不用折腾复杂规则，也不用反复复制粘贴到对话框。",
      interactiveBadge: "可试玩",
      pillars: {
        triage: {
          index: "01",
          title: "只有重要的邮件才会响铃，点一下就懂你",
          body: "验证码、安全提醒和重要联系人即时提醒你；工作动态汇总成摘要；广告和订阅静默归档。换一次分类，Tuulik 就会在本地记住同类邮件。",
          allTab: "全部",
          labels: {
            instant: "即时响铃",
            digest: "平静摘要",
            silent: "静默归档",
          },
          messages: [
            {
              tier: "instant",
              from: "林致远",
              subject: "Re: Q1 客户方案与合同最终确认",
              time: "2 分钟前",
              verdict: "立即响铃",
            },
            {
              tier: "instant",
              from: "账号安全提醒",
              subject: "登录校验验证码 849216（5 分钟内有效）",
              time: "5 分钟前",
              verdict: "立即响铃",
            },
            {
              tier: "digest",
              from: "Linear",
              subject: "4 个工作任务已流转至待验收",
              time: "28 分钟前",
              verdict: "18:00 摘要",
            },
            {
              tier: "digest",
              from: "Cloudflare 账单",
              subject: "本月服务账单与用量明细",
              time: "1 小时前",
              verdict: "18:00 摘要",
            },
            {
              tier: "silent",
              from: "周末订阅周报",
              subject: "第 590 期 — 精选更新与活动推荐",
              time: "3 小时前",
              verdict: "静默归档",
            },
          ],
          learnPrompt: "点一下调整此类邮件今后的提醒方式：",
          learnSender: "billing@cloud.example",
          learnDefaultTier: "silent",
          learnedTemplate: "已记住 · 今后来自 {sender} 的邮件将自动归入「{tier}」",
        },
        language: {
          index: "02",
          title: "外语邮件直接看懂、提炼要点、一键起草回复",
          body: "打开一封英文或日韩商务长信，立刻看到中文摘要与对照翻译，并生成可编辑的回复草稿——不用在翻译工具和邮箱之间来回切换。",
          tabs: {
            original: "原文（英文）",
            translated: "摘要与译文",
            reply: "回复草稿",
          },
          sender: "Sarah Jenkins · Northstar",
          senderEmail: "sarah@northstar.example",
          time: "14 分钟前",
          originalLangBadge: "English",
          originalSubject: "Updated Q1 timeline & contract sign-off for the joint launch",
          originalBody:
            "Hi Alex,\n\nThanks again for the productive call earlier this week. I've attached the revised Q1 launch timeline and cost estimate. If everything looks good on your side, we can finalize the agreement by Friday.",
          translatedLangBadge: "已译为中文",
          translatedSubject: "联合发布项目 Q1 最新排期与合同确认",
          translatedBody:
            "Hi Alex，\n\n感谢本周早些时候的高效沟通。附件是我们修订后的 Q1 发布排期与费用估算。如果贵方确认无误，我们可以在本周五前完成最终协议签署。",
          summaryTitle: "关键要点",
          summaryBullets: [
            "请确认附件中的 Q1 修订排期与费用估算",
            "周五前确认即可推进最终协议签署",
          ],
          replyBadge: "草稿已就绪 · 发送前由你审核",
          replyToLabel: "收件人：Sarah Jenkins <sarah@northstar.example>",
          replyDraft:
            "Hi Sarah,\n\nThanks for sending over the revised timeline and estimate. I'll review the details today and confirm with you by Thursday so we can stay on schedule for Friday.\n\nBest,\nAlex",
          replySendNote: "Tuulik 绝不会擅自发信——你可以修改后再点击发送。",
        },
        approval: {
          index: "03",
          title: "AI 帮你清理杂物，但永远先问过你",
          body: "无论是汇总未读发票，还是清理成百上千封旧促销：只读整理立刻完成，白名单发件人始终受保护，任何归档、退订或删除都必须经过你的确认卡片。",
          batches: [
            {
              id: "promos",
              label: "促销与营销通知",
              sender: "store-news@deals.example",
              count: 128,
            },
            {
              id: "digests",
              label: "过期活动与提醒",
              sender: "events@meetup.example",
              count: 43,
            },
          ],
          protectedSender: "Alice Chen · 财务与法务",
          protectedBadge: "白名单保护",
          actionTemplate: "预览并清理 {count} 封",
          emptyAction: "请选择要清理的批次",
          confirmedTitle: "已进入安全清理确认",
          confirmedNote: "所有清理都会先给你预览确认，白名单发件人始终受保护。",
          assistantPrompt: "把上周那 14 封促销周刊归档掉",
          pendingTitle: "归档这 14 封促销邮件",
          pendingBadge: "待你确认",
          confirmBtn: "确认执行",
          rejectBtn: "取消",
          approvedMsg: "已执行 · 14 封促销邮件已归档。",
          rejectedMsg: "已取消 · 你的邮箱未做任何改动。",
          resetBtn: "重置",
        },
        privacy: {
          index: "04",
          title: "隐私留在本地。软件免费，AI 随你选。",
          body: "Tuulik 通过加密 TLS/SSL 直连你的邮箱服务商，没有任何邮件中转服务器。内置本地 AI 或自配 API Key 免费使用；不想折腾配置的用户，也可以按需选择可选的 Tuulik Cloud AI 托管服务。",
          deviceLabel: "你的电脑",
          deviceSub: "本地邮件库 · 系统钥匙串加密",
          badge: "直连加密 · 零邮件中转服务器",
          providers: [
            { id: "gmail", label: "Gmail" },
            { id: "outlook", label: "Outlook" },
            { id: "qq", label: "QQ 邮箱" },
            { id: "netease_163", label: "网易 163" },
          ],
          tiers: {
            freeTitle: "桌面客户端 + 本地 AI / 自配 Key",
            freeBadge: "免费开源",
            freeBody:
              "全部核心邮箱功能、内置本地模型与自配 API Key 均可基于 GPL-3.0 协议免费使用。",
            managedTitle: "可选 Tuulik Cloud AI",
            managedBadge: "$4.99/月起",
            managedBody: "免配置开箱即用云端摘要、翻译与草稿生成，按需订阅、随时取消。",
            managedLinkLabel: "查看定价",
          },
        },
      },
    },
    install: {
      title: "让收件箱安静下来",
      subtitle: "免费桌面客户端，支持 macOS、Windows 与 Linux，一分钟连上你的第一个邮箱。",
      cliHint: "习惯用命令行安装？",
      cliLinkLabel: "前往下载页查看命令与校验文件",
      commandLabel: "或者用一行命令安装（自动选择适合你电脑的版本）",
      tabs: {
        unix: "macOS · Linux",
        windows: "Windows",
      },
      detectedTag: "当前系统",
      copy: "复制",
      copied: "已复制",
      allPackages: "全部安装包与安装说明",
    },
    founderNote: {
      eyebrow: "为什么做 Tuulik",
      title: "你的邮箱，不该绑架在一家公司能不能活下去上。",
      paragraphs: [
        "大多数 AI 邮箱都要求你把全部邮件托管到第三方云端，再收一笔不低的月费覆盖服务器账单。模型昂贵稀缺的时候，这样做多少说得通；但现在执行已经很便宜了，真正不该外包的是你自己的判断与确认权。",
        "因为 Tuulik 直连你的邮箱服务商、没有需要维持的邮件中转服务器，哪怕未来某一天我不再更新，你电脑上的客户端依然能正常收发邮件、不会“关服停用”。桌面端始终免费开源；可选的付费 Tuulik Cloud AI 托管服务，只是替不想管 Key 和本地模型的人省点事，顺便让项目能长期维护下去。",
      ],
      signature: "— JsonLee12138，Tuulik 开发者",
    },
    faq: {
      title: "常见问题",
      items: [
        {
          q: "Tuulik 免费吗？怎么收费？",
          a: "Tuulik 桌面端完全免费，并以 GPL-3.0-only 协议开源；你可以使用内置的本地 AI 或自行配置 API Key，同样免费。面向不想折腾模型下载与 Key 配置的用户，我们也提供可选的 Tuulik Cloud AI，具体价格与计费方式请查看定价页。",
          link: {
            label: "查看定价详情",
            href: "/zh/pricing/",
          },
        },
        {
          q: "目前没有手机版怎么办？",
          a: "iOS 与 Android 原生客户端正在规划中。在此期间，因为 Tuulik 在电脑上通过标准 IMAP 协议整理、归档和清理邮件，你在手机上继续打开 Gmail 或 Apple Mail 时，收件箱也会清爽很多。",
        },
        {
          q: "支持哪些邮箱？",
          a: "Gmail / Google Workspace、Outlook / Microsoft 365、iCloud、Fastmail、Yahoo Mail、Naver Mail、QQ 邮箱、网易 163 / 126、阿里邮箱、钉钉与飞书邮箱、新浪邮箱、139 邮箱，以及其他支持 IMAP 的邮箱。",
        },
        {
          q: "我的邮件存在哪里？",
          a: "只存在你自己的电脑上。Tuulik 直接连接你的邮箱服务商，没有任何邮件中转服务器；账号凭据加密后保存在本机，并由系统钥匙串保护。",
        },
        {
          q: "连接 Gmail 时申请的权限用来做什么？",
          a: "只用于在你的电脑上收发、同步、搜索和整理邮件，以及显示你的账号邮箱地址。Tuulik 不读取你的通讯录、日历或云端硬盘，不会把 Google 数据用于广告或 AI 模型训练，也不会出售或分享给任何人。只有当你主动配置第三方 AI 服务并手动请求摘要、翻译或草稿时，那一封邮件的内容才会发往你选择的服务。详见隐私权政策。",
          link: {
            label: "隐私权政策",
            href: "/zh/privacy/",
          },
        },
        {
          q: "会收集统计数据或崩溃报告吗？",
          a: "Tuulik 不收集任何行为分析、广告数据或邮件内容。为了排查崩溃与稳定性问题，客户端包含可选且严格脱敏的错误诊断（Sentry），仅发送白名单事件码，不含邮件内容与凭据，可随时在「设置 → 隐私」中关闭。",
        },
        {
          q: "macOS 提示「已损坏」或「无法验证开发者」怎么办？",
          a: "Tuulik 的 macOS 版暂未经过 Apple 公证。把 Tuulik 拖进「应用程序」后，在终端运行 `xattr -dr com.apple.quarantine /Applications/Tuulik.app` 再打开即可；使用下载页的一行命令安装则不需要这一步。",
        },
      ],
    },
  },
  sponsorPage: {
    eyebrow: "独立维护 · GPL-3.0-only",
    title: "让 Tuulik 继续安静、本地、独立地跑下去。",
    subtitle:
      "做一个不绑架云端、不靠融资讲故事的邮箱客户端，是有意为之的选择。桌面端、本地 AI 与自配 Key 永远免费。如果 Tuulik 真的帮你换来过一个清静的早晨，欢迎随手请我喝杯咖啡——没有特权、没有负担。",
    whatItFundsTitle: "这杯咖啡实际在支持什么",
    whatItFunds: [
      {
        title: "本地优先的开源核心",
        body: "IMAP 直连同步、SQLite + FTS5 离线全文搜索、系统钥匙串加密与人工审批卡片，持续以 GPL-3.0-only 免费开源。",
      },
      {
        title: "多平台打包与签名维护",
        body: "保持 macOS、Windows 与 Linux 三端安装包稳定可复现，用于发版构建与未来的 Apple 公证签名成本。",
      },
      {
        title: "不赶热点的克制打磨",
        body: "把时间留给修复细节瑕疵、优化分级规则，并拒绝那些只会制造噪音的冗余功能。",
      },
    ],
    freeWaysTitle: "不花钱也同样帮大忙",
    freeWays: [
      { label: "去 GitHub 点个 Star", href: "https://github.com/JsonLee12138/Tuulik" },
      { label: "提交问题或建议", href: "https://github.com/JsonLee12138/Tuulik/issues" },
    ],
    separationTitle: "与商业计费及 Paddle 完全隔离说明",
    separationBody:
      "本页的自愿赞赏与赞助仅用于支持 GPL-3.0-only 开源客户端本体持续开发，不兑换任何商业权益、托管 AI 额度或服务承诺，与 Tuulik Cloud AI 付费服务完全无关，且不通过 Paddle.com 处理。",
    pricingRedirectLabel: "如果你需要的是免配置托管 AI 服务、合规发票与售后保障：",
    pricingRedirectCta: "前往查看 Tuulik Cloud AI 定价",
    channelsTitle: "自愿赞助方式",
    kofiTitle: "在 Ko-fi 请我喝杯咖啡",
    kofiBody:
      "通过 Ko-fi 送出一笔一次性自愿打赏，无需订阅、无需注册，纯粹支持开源桌面端的长期维护。",
    kofiCta: "请作者喝杯咖啡",
    kofiCaption: "一次性自愿打赏 · 不含商业权益",
    wechatTitle: "微信赞赏码",
    wechatBody: "使用微信扫一扫自愿赞赏，感谢你对开源项目的支持。",
    wechatAlt: "JsonLee 的微信赞赏码",
    wechatCaption: "微信扫码 · 自愿支持开源本体",
  },
  downloadPage: {
    eyebrow: "桌面端发行版",
    title: "下载 Tuulik",
    subtitle:
      "提供 macOS、Windows 与 Linux 免费开源桌面安装包。可选 Tuulik Cloud AI 可在定价页查看，移动端（iOS / Android）正在规划中。",
    channelStable: "正式版",
    channelBeta: "Beta 预览版",
    publishedLabel: "发布于",
    recommendedBadge: "推荐你的当前设备",
    detectedLabel: "识别结果",
    downloadBtn: "立即下载",
    otherFormatsLabel: "同架构其他安装包格式",
    cliToggleLabel: "习惯使用命令行安装？（macOS / Linux / Windows）",
    allPlatformsToggleShow: "展开全部平台与架构矩阵",
    allPlatformsToggleHide: "收起全部平台矩阵",
    verifyTitle: "校验安装包完整性",
    verifyBody:
      "每个 Tuulik 发行版均在 GitHub Releases 随附单包 `.sha256` 文件以及汇总校验清单 `SHA256SUMS`。",
    checksumBtn: "下载 SHA256SUMS",
    releaseNotesBtn: "前往 GitHub Release",
    noArtifacts: "该通道暂未发布安装包。",
    mobileRoadmapTitle: "移动端应用（iOS & Android）",
    mobileRoadmapBadge: "规划中",
    mobileRoadmapBody:
      "Tuulik 当前发布桌面端。由于整理与清理结果会通过标准 IMAP 同步回邮箱，你现有的手机邮件应用现在就能更清爽；原生 iOS 与 Android 客户端将在后续推出。",
    mobileTargets: ["iOS（iPhone / iPad）— 规划中", "Android — 规划中"],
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
    guide: {
      title: "如何安装",
      copyCommand: "复制",
      copiedCommand: "已复制",
      os: {
        macos: [
          {
            title: "下载 .dmg 安装包",
            body: "Apple 芯片（M1 及以后）选 Apple Silicon，较早的 Mac 选 Intel，上方按钮已为你自动选好。",
          },
          {
            title: "拖到「应用程序」",
            body: "打开 .dmg，把 Tuulik 拖进「应用程序」文件夹。",
          },
          {
            title: "首次打开前解除隔离",
            body: "Tuulik 暂未经过 Apple 公证，首次打开前请在「终端」运行下面这行命令，然后双击打开。使用上方命令行安装则无需这一步。",
            commands: ["xattr -dr com.apple.quarantine /Applications/Tuulik.app"],
          },
        ],
        windows: [
          {
            title: "下载安装程序",
            body: "大多数电脑选 x64，ARM 设备（如 Surface Pro X）选 ARM64，推荐 -setup.exe。",
          },
          {
            title: "运行安装程序",
            body: "双击运行；如果出现「Windows 已保护你的电脑」，点「更多信息」→「仍要运行」。",
          },
          {
            title: "打开 Tuulik",
            body: "在开始菜单找到 Tuulik，添加你的第一个邮箱。",
          },
        ],
        linux: [
          {
            title: "选择适合你发行版的格式",
            body: "Debian / Ubuntu 选 .deb，Fedora / RHEL 选 .rpm，其他发行版用 AppImage。",
          },
          {
            title: "安装或运行",
            body: "使用包管理器安装，或赋予 AppImage 执行权限后直接运行。",
            commands: [
              "sudo apt install ./tuulik-*.deb",
              "sudo dnf install ./tuulik-*.rpm",
              "chmod +x tuulik-*.AppImage && ./tuulik-*.AppImage",
            ],
          },
          {
            title: "打开 Tuulik",
            body: "在应用菜单中打开 Tuulik，添加你的第一个邮箱。",
          },
        ],
      },
    },
  },
  changelogPage: {
    eyebrow: "版本历史",
    title: "更新日志",
    subtitle: "桌面端版本更新与问题修复记录（同步自 GitHub Releases）。",
    liveSyncedBadge: "已实时同步 GitHub Releases",
    bundledBadge: "构建快照数据",
    prereleaseBadge: "Beta",
    stableBadge: "正式版",
    filterStable: "正式版",
    filterAll: "全部",
    filterBeta: "Beta",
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
      "详细说明 Tuulik 桌面邮件客户端、官方网站及可选 Tuulik Cloud AI 服务如何访问、使用、存储、保留与删除你的数据。",
    effectiveDate: "最近更新：2026 年 12 月 28 日",
    limitedUseBadge: "遵守 Google API Services User Data Policy（Limited Use）",
    tocTitle: "目录",
    facts: [
      { label: "数据控制者", value: "Junsong Li（Tuulik / JsonLee12138）" },
      { label: "主体类型", value: "Individual / Sole Proprietor" },
      { label: "所在地区", value: "China" },
      {
        label: "联系邮箱",
        value: "lijunsong2@gmail.com",
        href: "mailto:lijunsong2@gmail.com",
      },
    ],
    overview: {
      title: "隐私与安全，一页说清",
      items: [
        {
          title: "邮件只在你的电脑上",
          body: "Tuulik 直接连接你的邮箱服务商，同步的邮件、附件和搜索索引都保存在本机。我们没有任何存放你邮件的服务器。",
        },
        {
          title: "账号凭据加密保存",
          body: "登录凭据（包括 Google 授权令牌）加密后保存在你的电脑上，并由系统钥匙串保护，不会上传。",
        },
        {
          title: "Google 数据只用于收发邮件",
          body: "Gmail 权限只用于在你的电脑上同步、阅读、搜索、整理和发送邮件，遵守 Google API 服务用户数据政策（含有限使用要求）；不用于广告或 AI 模型训练，不出售也不分享。",
        },
        {
          title: "透明且可关闭的崩溃诊断",
          body: "零广告与行为追踪。脱敏崩溃诊断（Sentry）仅上报白名单错误码，绝不包含邮件内容与令牌，可随时在「设置 → 隐私」关闭。",
        },
      ],
    },
    sections: [
      {
        id: "overview",
        heading: "1. 概述、数据控制者与本地优先架构",
        paragraphs: [
          "本隐私权政策适用于开源桌面邮件客户端 Tuulik、可选 Tuulik Cloud AI 托管网关及官方网站 https://tuulik.jsonlee12138.com/（定价：https://tuulik.jsonlee12138.com/zh/pricing/，服务条款：https://tuulik.jsonlee12138.com/zh/terms/），由位于中国的个人开发者 Junsong Li（运营品牌 Tuulik / GitHub: JsonLee12138，Individual / Sole Proprietor，联系邮箱：lijunsong2@gmail.com）维护。浏览官网产品介绍、下载安装包与阅读法务政策完全公开，无需登录账号。",
          "Tuulik 在你的本地计算机直接运行，并通过加密 TLS/SSL 连接直连你的邮箱服务商。Tuulik 不运营任何云端邮箱代理服务器、行为统计分析服务、广告追踪网络或存储你邮件与授权凭据的远程数据库。可选且严格脱敏的错误诊断功能（Sentry）详见第 5 节，可随时在「设置 → 隐私」中关闭。",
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
        heading: "5. 数据共享、崩溃诊断与可选 Tuulik Cloud AI",
        paragraphs: [
          "Tuulik 绝不向广告商、数据经纪商、分析服务商或任何第三方出售、出租、披露或共享你的邮件内容与 Google 用户数据。",
          "可选崩溃与错误诊断（Sentry）：自 v1.4.0 起，Tuulik 通过单点限流的 Rust 出口向 Sentry 发送经过 PII 脱敏的诊断事件，仅包含白名单事件码、软件版本与操作系统信息。邮件主题、正文、附件、发件人/收件人地址与 OAuth 令牌会被严格剔除，绝不上传。你可以随时在「设置 → 隐私」中关闭此项（默认开启）。",
          "默认启用的端侧规则过滤（L0）与本地推理模型（L1 Laya ONNX / 内置 llama-server Qwen 模型）完全离线运行于你的本机。仅当你主动开启并显式触发外部生成式 AI 接口、本地 CLI 或可选的 Tuulik Cloud AI 服务时，完成该单次摘要、翻译或草稿请求所需的最小化脱敏邮件上下文才会被发送至托管网关与上游推理模型。",
          "Tuulik Cloud AI 不会在开发者服务器留存你的邮件正文，也绝不将你的往来邮件或 Google 用户数据用于训练任何 AI 或机器学习模型，严格遵守 Google API Services User Data Policy（Limited Use）。为实现设备鉴权、防滥用与权益校验，服务端仅保存最小化的非邮件元数据（订单/订阅 ID、状态、到期时间、购买邮箱及哈希化兑换码等）。",
        ],
      },
      {
        id: "payment-data",
        heading: "6. 支付与账单数据处理（Paddle.com）",
        paragraphs: [
          "开发者不接触、不收集、不存储你的完整银行卡号、CVV 安全码或银行账户凭据。",
          "订单、账单地址、税费计算与合规发票由我们的 Merchant of Record（Paddle.com）依据其隐私政策处理，后端仅通过 Webhook 接收非敏感的交易/订阅状态与购买邮箱以发放权益。",
        ],
        links: [
          {
            label: "Paddle 隐私政策",
            href: "https://www.paddle.com/legal/privacy",
            external: true,
          },
          {
            label: "Paddle 买家条款",
            href: "https://www.paddle.com/legal/terms",
            external: true,
          },
        ],
      },
      {
        id: "website-storage",
        heading: "7. 官网访问日志与浏览器存储说明",
        paragraphs: [
          "本官方网站部署在 Cloudflare Workers 与 Pages 上。Cloudflare 可能处理基础 HTTP 访问日志（IP、请求路径、时间戳与 User-Agent）以保障网络安全与区域路由。本网站不使用任何第三方跨站广告追踪 Cookie。",
        ],
        bullets: [
          "`localStorage`：仅用于保存主题偏好（`tuulik-theme`）与你手动切换的语言（`tuulik-locale`）。",
          "`sessionStorage`：仅用于缓存发行版本信息与用于自动展示区域定价的国家码（`tuulik-region-country-v1`）。",
        ],
      },
      {
        id: "limited-use",
        heading: "8. Google API 服务用户数据政策（受限使用声明）",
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
        heading: "9. 数据保留期限、本地删除与 GDPR / CCPA 权利",
        paragraphs: [
          "本地邮件保留：全部同步邮件与令牌仅保存在用户本机，开发者服务器上零邮件留存，移除账号或删除本地目录即彻底删除。",
          "云端元数据保留：非邮件的订单/订阅权益元数据仅在权益有效期间及财务税务法规要求的期限内保留；防滥用限流日志一般保留不超过 30 天。",
          "依据 GDPR / CCPA 等适用隐私法规，你有权向我们申请访问、更正或删除我们持有的相关个人元数据。请发送邮件至 lijunsong2@gmail.com，我们将在 30 天内响应处理。",
        ],
        bullets: [
          "客户端内移除账号：在 Tuulik 设置中删除对应 Gmail 账号，会立即删除加密后的本地 OAuth 令牌及 `tuulik.db` 中对应的全部邮件缓存与索引。",
          "手工清理本地目录：删除 Tuulik 的本地应用数据目录即可彻底清除所有离线缓存与凭据文件。",
          "撤销 Google 账号授权：随时访问 Google 账号权限管理页面（https://myaccount.google.com/permissions）撤销 Tuulik 的访问权限。",
        ],
        link: {
          label: "前往 Google 账号权限管理撤销授权",
          href: "https://myaccount.google.com/permissions",
        },
      },
      {
        id: "scope-contact",
        heading: "10. 平台范围、政策更新与联系方式",
        paragraphs: [
          "Tuulik 当前发布桌面端应用（macOS、Windows、Linux）。后续推出的移动端（iOS 与 Android）将延续相同的本地优先加密架构并继续受本隐私权政策约束。如本政策有实质更新，将在 https://tuulik.jsonlee12138.com/zh/privacy/ 页面公布并更新修订日期。",
          "如对本隐私权政策、Google API 数据处理或隐私权利有任何疑问，请通过 lijunsong2@gmail.com 联系开发者 Junsong Li（Tuulik / JsonLee12138）。",
        ],
        link: {
          label: "发送邮件至 lijunsong2@gmail.com",
          href: "mailto:lijunsong2@gmail.com",
        },
      },
    ],
    relatedLinksHeading: "相关法务页面",
  },
  termsPage: {
    eyebrow: "法律条款",
    title: "服务条款",
    subtitle: "适用于使用 Tuulik 桌面端软件、本官方网站及可选 Tuulik Cloud AI 付费服务的条款说明。",
    effectiveDate: "最近更新：2026 年 12 月 28 日",
    tocTitle: "目录",
    facts: [
      { label: "运营主体", value: "Junsong Li（Tuulik / JsonLee12138）" },
      { label: "主体类型", value: "Individual / Sole Proprietor" },
      { label: "所在地区", value: "China" },
      {
        label: "联系邮箱",
        value: "lijunsong2@gmail.com",
        href: "mailto:lijunsong2@gmail.com",
      },
    ],
    callout: {
      title: "Merchant of Record — Paddle.com",
      body: "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. Purchases are also governed by the Paddle Buyer Terms.",
      links: [
        {
          label: "Paddle Buyer Terms",
          href: "https://www.paddle.com/legal/terms",
          external: true,
        },
        {
          label: "退款政策（14 天）",
          href: "/zh/refund/",
        },
      ],
    },
    sections: [
      {
        id: "operator-license",
        heading: "1. 运营主体、开源本体与付费服务边界",
        paragraphs: [
          "Tuulik（https://tuulik.jsonlee12138.com）由位于中国的个人开发者 Junsong Li（运营品牌 Tuulik / GitHub: JsonLee12138，Individual / Sole Proprietor，联系邮箱：lijunsong2@gmail.com）运营。",
          "本条款明确区分开源软件本体与可选商业增值服务：",
        ],
        bullets: [
          "Tuulik 桌面端应用程序与 Rust 核心库：基于 GNU General Public License v3.0（GPL-3.0-only）协议永久免费开源。本地邮箱同步、内置本地 AI 与自带 API Key（BYOK）均受 GPL-3.0-only 许可保护。",
          "Tuulik Cloud AI（可选托管服务）：独立的可选付费托管 AI 网关，提供免配置分流、摘要、翻译与回复草稿，适用本服务条款。",
          "官方网站（`tuulik-site`）：单独遵循 MIT 开源协议。",
        ],
      },
      {
        id: "mor",
        heading: "2. Paddle Merchant of Record 强制声明",
        paragraphs: [
          "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. Purchases are also governed by the Paddle Buyer Terms https://www.paddle.com/legal/terms.",
        ],
        links: [
          {
            label: "Paddle Buyer Terms",
            href: "https://www.paddle.com/legal/terms",
            external: true,
          },
          {
            label: "Paddle Privacy Policy",
            href: "https://www.paddle.com/legal/privacy",
            external: true,
          },
        ],
      },
      {
        id: "billing-renewal",
        heading: "3. 定价、自动续费与取消条款",
        paragraphs: [
          "定价页（https://tuulik.jsonlee12138.com/zh/pricing/）展示的订阅价格均为不含税价（Tax-exclusive），适用 VAT / Sales Tax / JCT 由 Paddle.com 在结账页按账单地区自动计算并叠加。",
        ],
        bullets: [
          "自动续费订阅（Paddle.com）：按月或按年预付并自动续费，直至你取消。价格如调整将提前通知；你随时可通过订单收据邮件中的 Paddle Customer Portal 或发送邮件至 lijunsong2@gmail.com 取消。取消后下周期不再扣款，权益保留至当前账期结束，符合条件的退款按 14 天退款政策处理。",
          "到期或取消后：桌面端本地邮箱同步、本地 AI 与 BYOK 功能均不受限制，继续免费可用。",
        ],
        links: [
          { label: "查看定价", href: "/zh/pricing/" },
          { label: "退款政策（14 天）", href: "/zh/refund/" },
        ],
      },
      {
        id: "fair-use",
        heading: "4. 公平使用政策（FUP）",
        paragraphs: [
          "为保障所有用户的服务质量，Tuulik Cloud AI 适用透明的三档公平使用机制（`Normal` → `Light Mode` → `Limit Reached`）。发生以下滥用行为时，我们有权暂停或终止服务：",
        ],
        bullets: [
          "使用自动化脚本高频刷量或恶意攻击托管网关。",
          "将 Tuulik Cloud AI 作为通用 LLM 代理在客户端之外滥用。",
          "逆向工程、篡改或尝试绕过限流、鉴权及计费机制。",
          "转售、共享或非法分发订阅、兑换码或访问凭证。",
          "从事任何违法、侵权或欺诈活动。",
        ],
      },
      {
        id: "user-responsibility",
        heading: "5. 本地运行、人工审批与免责声明",
        paragraphs: [
          "Tuulik 在你的本地设备运行，并直连第三方邮箱服务商（如 Gmail、Outlook、iCloud、Fastmail、Yahoo、Naver、网易邮箱、QQ 邮箱等）及你自行配置的 AI 服务。",
          "你有责任妥善保管本地设备安全、遵守各邮箱服务商的使用条款，并在执行批量清理、永久删除或发送邮件等不可逆操作前通过人工审批卡片仔细确认。",
          "软件本体及可选 Tuulik Cloud AI 均按「现状」（AS IS）和「可用状态」（AS AVAILABLE）提供，不附带任何明示或暗示的担保。重要往来邮件建议始终在邮箱服务商服务端保留备份。",
        ],
      },
      {
        id: "contact",
        heading: "6. 条款变更与联系方式",
        paragraphs: [
          "条款如有重要变更，将在 https://tuulik.jsonlee12138.com/zh/terms/ 公示并更新生效日期。",
          "关于服务条款或 Tuulik Cloud AI 的任何问题，欢迎发送邮件至 lijunsong2@gmail.com 或在 GitHub Issues（https://github.com/JsonLee12138/Tuulik/issues）提交反馈。",
        ],
        links: [
          {
            label: "发送邮件至 lijunsong2@gmail.com",
            href: "mailto:lijunsong2@gmail.com",
          },
          {
            label: "GitHub Issues",
            href: "https://github.com/JsonLee12138/Tuulik/issues",
            external: true,
          },
        ],
      },
    ],
    relatedLinksHeading: "相关法务页面",
  },
  refundPage: {
    eyebrow: "账单与售后",
    title: "退款政策",
    subtitle: "说明可选 Tuulik Cloud AI 的 14 天退款政策与订阅取消规则。",
    effectiveDate: "最近更新：2026 年 12 月 28 日",
    tocTitle: "目录",
    facts: [
      { label: "退款窗口", value: "购买后 14 天内" },
      { label: "Merchant of Record", value: "Paddle.com" },
      { label: "运营主体", value: "Junsong Li（Tuulik）" },
      {
        label: "支持邮箱",
        value: "lijunsong2@gmail.com",
        href: "mailto:lijunsong2@gmail.com",
      },
    ],
    callout: {
      title: "与 Paddle Buyer Terms 保持一致",
      body: "Tuulik Cloud AI 订单均由 Paddle.com 作为 Merchant of Record 处理。退款政策严格遵循 14 天退款标准及 Paddle Buyer Terms（含欧盟/英国法定消费者撤回权）。",
      links: [
        {
          label: "Paddle Buyer Terms",
          href: "https://www.paddle.com/legal/terms",
          external: true,
        },
        {
          label: "查看定价",
          href: "/zh/pricing/",
        },
      ],
    },
    sections: [
      {
        id: "window",
        heading: "1. 14 天退款政策",
        paragraphs: [
          "对于通过 Paddle.com 处理的 Tuulik Cloud AI 订单，我们提供自交易日起 14 天内的退款政策（14-day refund policy），符合 Paddle 消费者保护标准与欧盟/英国法定撤回权。",
        ],
      },
      {
        id: "how-to-request",
        heading: "2. 申请方式",
        paragraphs: ["你可以通过以下任一方式申请退款："],
        bullets: [
          "Paddle 自助入口：打开订单收据邮件中的 Customer Portal / 支持链接，直接向 Paddle.com 提交申请。",
          "邮件联系支持：发送邮件至 lijunsong2@gmail.com，附上订单号（Transaction ID）与购买邮箱，我们将尽快协助处理。",
        ],
        links: [
          {
            label: "发送邮件至 lijunsong2@gmail.com",
            href: "mailto:lijunsong2@gmail.com",
          },
        ],
      },
      {
        id: "timelines",
        heading: "3. 原路退回时效",
        paragraphs: ["退款审核通过后，Paddle.com 会按原支付方式退回款项："],
        bullets: [
          "信用卡 / 借记卡：通常 3–5 个工作日（视发卡行处理速度最长可能需要 5–10 个工作日）。",
          "PayPal：通常在 48 小时内到账。",
        ],
      },
      {
        id: "cancellation",
        heading: "4. 订阅取消与到期说明",
        paragraphs: [
          "Paddle 订阅用户可随时通过收据邮件中的 Customer Portal 或致信 lijunsong2@gmail.com 取消续费。",
        ],
        bullets: [
          "取消后下个账期不再扣费。",
          "当前周期扣费 14 天内可按本政策申请退款；超过 14 天后权益持续保留至当前账期结束。",
          "取消或到期后，开源桌面客户端、本地 AI 与 BYOK 功能不受任何影响。",
        ],
      },
      {
        id: "fair-use-exceptions",
        heading: "5. 防滥用与合规说明",
        paragraphs: [
          "退款资格须同时遵循 Paddle Buyer Terms（https://www.paddle.com/legal/terms）。在适用法律允许的范围内，对于反复恶意退款、故意滥用网关（违反公平使用政策）或欺诈性拒付，我们保留核查与处理的权利。",
        ],
        links: [
          {
            label: "Paddle Buyer Terms",
            href: "https://www.paddle.com/legal/terms",
            external: true,
          },
          {
            label: "服务条款",
            href: "/zh/terms/",
          },
        ],
      },
    ],
    relatedLinksHeading: "相关法务页面",
  },
  footer: {
    logoAlt: "Tuulik 标志",
    etymologyTitle: "Tuulik · 风铃",
    etymologyBody:
      "源自爱沙尼亚语“风车”，中文取意“风铃”——风起时只在真正重要的时刻清脆响起，其余时间留给安静与专注。",
    groups: {
      product: "产品",
      legal: "隐私与条款",
      community: "开源社区",
    },
    links: {
      features: "功能",
      pricing: "定价",
      download: "下载桌面端",
      changelog: "更新日志",
      privacy: "隐私权政策",
      terms: "服务条款",
      refund: "退款政策",
      sponsor: "赞助开源",
      github: "GitHub",
      releases: "发行版",
      issues: "问题反馈",
      email: "lijunsong2@gmail.com",
    },
    morNotice: "Tuulik Cloud AI 订单、发票与退款由 Paddle.com（Merchant of Record）处理。",
    license: "基于 GPL-3.0-only 开源 · 支持 macOS、Windows、Linux",
    copyright: "© 2026 Junsong Li (JsonLee12138) · Tuulik",
  },
};
