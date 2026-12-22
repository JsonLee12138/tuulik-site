import type { SiteCopy } from "./types";

export const zh: SiteCopy = {
  locale: "zh",
  localeLabel: "中文",
  htmlLang: "zh-CN",
  meta: {
    homeTitle: "Tuulik (风铃) — 只在重要时响起的开源桌面邮箱",
    homeDescription:
      "免费开源的桌面邮件客户端，支持 macOS、Windows 与 Linux，直连 Gmail、Outlook、iCloud、QQ 邮箱与网易 163/126。重要邮件即时提醒，其余自动归类，邮件和账号凭据只保存在你的电脑上。",
    downloadTitle: "下载 Tuulik — macOS、Windows 与 Linux 桌面端安装包",
    downloadDescription:
      "下载 Tuulik 最新桌面端安装包（macOS Apple 芯片 / Intel、Windows、Linux）并查看安装步骤与 SHA-256 校验文件；移动端正在规划中。",
    changelogTitle: "更新日志 — Tuulik 版本发布记录",
    changelogDescription: "Tuulik 桌面端版本发布历史与功能更新记录，同步自 GitHub。",
    privacyTitle: "隐私权政策 — Tuulik",
    privacyDescription:
      "Tuulik 隐私权政策与 Google API Services User Data Policy（Limited Use 受限使用）合规声明：本地优先存储、系统钥匙串加密、零云端中转。",
    termsTitle: "服务条款 — Tuulik",
    termsDescription: "Tuulik 桌面端邮件客户端开源许可（GPL-3.0）与服务条款说明。",
    keywords:
      "Tuulik, tuulik, 风铃邮箱, Gmail 客户端, QQ 邮箱电脑版, 163 邮箱客户端, Outlook 客户端, 免费邮件客户端, 隐私邮箱, 桌面邮件客户端, Mac 邮件客户端, Windows 邮件客户端",
    ogImageAlt: "Tuulik (风铃) — 只在重要时响起的邮箱",
    applicationSubCategory: "电子邮件与效率客户端",
    alternateNames: ["tuulik", "Tuulik Mail", "风铃"],
    featureList: [
      "三档风铃通知：即时提醒、平静摘要、静默归档",
      "把 Gmail、Outlook、iCloud、QQ、网易 163、飞书等邮箱收进一个应用",
      "越用越懂你：每次调整分类都会在本地记住",
      "按发件人批量预览并清理旧邮件，白名单发件人始终受保护",
      "邮件与账号凭据只保存在你的电脑上，由系统钥匙串保护",
    ],
  },
  nav: {
    logoAlt: "Tuulik 图标",
    home: "首页",
    features: "功能",
    safety: "隐私与安全",
    download: "下载",
    changelog: "更新日志",
    privacy: "隐私政策",
    support: "打赏",
    installCta: "下载",
    themeToDark: "切换深色模式",
    themeToLight: "切换浅色模式",
    menu: "切换导航菜单",
  },
  hero: {
    headline: "只在重要时响起的邮箱。",
    subcopy:
      "Tuulik 是免费开源的桌面邮件客户端，把 Gmail、Outlook、QQ、163 等邮箱收进一个安静的应用。重要邮件即时提醒，其余自动归类；邮件和账号凭据只保存在你的电脑上。",
    privacyCta: "隐私权政策",
    termsCta: "服务条款",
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
  },
  home: {
    titleStrip: {
      otherPlatforms: "其他平台",
    },
    demo: {
      windowTitle: "Tuulik · 风铃邮箱",
      sampleBadge: "交互演示 · 示例数据",
      restartTour: "重新开始引导",
      desktopOnlyNote: "在电脑上打开即可交互体验",
      posterAlt: "Tuulik 桌面客户端界面：左侧为邮箱目录，中间为分级邮件列表，右侧为阅读窗口",
    },
    providers: {
      title: "支持你常用的邮箱",
      subtitle: "直连官方服务器，把多个邮箱收进一个安静的应用",
      pauseLabel: "暂停旋转动画",
      playLabel: "继续旋转动画",
      items: [
        { id: "gmail", label: "Gmail" },
        { id: "outlook", label: "Outlook" },
        { id: "icloud", label: "iCloud" },
        { id: "qq", label: "QQ 邮箱" },
        { id: "netease_163", label: "网易 163 / 126" },
        { id: "feishu", label: "飞书" },
        { id: "alimail_qiye", label: "阿里邮箱" },
        { id: "fastmail", label: "Fastmail" },
        { id: "sina", label: "新浪" },
        { id: "mail_139", label: "139 邮箱" },
        { id: "custom", label: "任意 IMAP 邮箱" },
      ],
    },
    features: {
      title: "安静，但不错过任何重要的事。",
      interactiveBadge: "可交互预览",
      items: [
        {
          key: "tiers",
          title: "只有重要的邮件才会响铃",
          body: "验证码、安全提醒和重要联系人即时提醒你；工作动态汇总成摘要；广告和订阅静默归档。",
        },
        {
          key: "learns",
          title: "越用越懂你",
          body: "把一封邮件换个分类，Tuulik 就会记住，下次同类邮件自动归好——全部在你的电脑上完成。",
        },
        {
          key: "cleanup",
          title: "一次清掉成堆的旧邮件",
          body: "按发件人或类型筛出促销和通知，先预览再清理；加入白名单的发件人始终受保护。",
        },
        {
          key: "local",
          title: "邮件只存在你的电脑上",
          body: "Tuulik 直接连接你的邮箱，没有中转服务器。账号凭据加密保存在本机，由系统钥匙串保护。",
        },
        {
          key: "assistant",
          title: "内置 AI 小助手与 A2UI 卡片，但由你做主",
          body: "右下角悬浮小助手自动感知当前邮件或整串会话，支持总结、翻译、起草回复与生成分类规则；归档、删除等写操作必须经过你的确认卡片授权。",
        },
      ],
      showcase: {
        tiers: {
          allTab: "全部",
          labels: {
            instant: "即时响铃",
            digest: "平静摘要",
            silent: "静默归档",
          },
          messages: [
            {
              tier: "instant",
              from: "Alice Chen",
              subject: "Re: Q1 桌面端发布清单确认",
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
        },
        learns: {
          from: "云服务账单与活动",
          senderEmail: "billing@cloud.example",
          subject: "本月账单明细与优惠推荐",
          promptLabel: "点一下调整此类邮件今后的提醒方式",
          defaultTier: "silent",
          learnedTemplate: "已记住 · 今后来自 {sender} 的邮件将自动归入「{tier}」",
        },
        cleanup: {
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
          resetBtn: "重置",
        },
        local: {
          deviceLabel: "你的电脑",
          deviceSub: "本地邮件库 · 系统钥匙串保护",
          badge: "直连加密 · 零中转服务器",
          providers: [
            { id: "gmail", label: "Gmail" },
            { id: "outlook", label: "Outlook" },
            { id: "qq", label: "QQ 邮箱" },
            { id: "netease_163", label: "网易 163" },
          ],
        },
        assistant: {
          prompt: "总结当前会话中的报销与发票邮件，并翻译英文附件说明",
          readResultTitle: "已整理 3 封未读发票（共 ¥2,840）并生成中文译文",
          readResultBadge: "A2UI 摘要 · 只读完成",
          pendingTitle: "归档这 14 封促销邮件",
          pendingBadge: "确认卡片 · 待授权",
          confirmBtn: "确认执行",
          rejectBtn: "取消",
          approvedMsg: "已执行 · 14 封促销邮件已归档。",
          rejectedMsg: "已取消 · 你的邮箱未做任何改动。",
          resetBtn: "再试一次",
        },
      },
    },
    install: {
      title: "下载 Tuulik",
      subtitle: "免费 · 开源 · 支持 macOS、Windows 与 Linux",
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
    faq: {
      title: "常见问题",
      items: [
        {
          q: "Tuulik 免费吗？",
          a: "完全免费，并以 GPL-3.0 协议开源，源代码在 GitHub 公开。没有订阅，也没有内购。",
        },
        {
          q: "支持哪些邮箱？",
          a: "Gmail / Google Workspace、Outlook / Microsoft 365、iCloud、Fastmail、QQ 邮箱、网易 163 / 126、阿里邮箱、钉钉与飞书邮箱、新浪邮箱、139 邮箱，以及其他支持 IMAP 的邮箱。",
        },
        {
          q: "支持哪些系统？",
          a: "macOS（Apple 芯片与 Intel）、Windows（x64 与 ARM64）、Linux（x64 与 ARM64，提供 .deb、.rpm、AppImage）。手机版正在规划中。",
        },
        {
          q: "我的邮件存在哪里？",
          a: "只存在你自己的电脑上。Tuulik 直接连接你的邮箱服务商，没有任何中转服务器；账号凭据加密后保存在本机，并由系统钥匙串保护。",
        },
        {
          q: "连接 Gmail 时申请的权限用来做什么？",
          a: "只用于在你的电脑上收发、同步、搜索和整理邮件，以及显示你的账号邮箱地址。Tuulik 不读取你的通讯录、日历或云端硬盘，不会把 Google 数据用于广告或 AI 模型训练，也不会出售或分享给任何人。只有当你自己在设置里接入第三方 AI 服务并手动请求摘要或草稿时，那一封邮件的内容才会从你的电脑直接发送给你选择的服务。详见隐私政策。",
          link: {
            label: "隐私权政策",
            href: "/zh/privacy/",
          },
        },
        {
          q: "会不停地弹通知吗？",
          a: "不会。只有验证码、重要联系人等即时邮件会提醒你，其余汇总进摘要或静默归档，你也可以随时调整。",
        },
        {
          q: "macOS 提示「已损坏」或「无法验证开发者」怎么办？",
          a: "Tuulik 的 macOS 版暂未经过 Apple 公证。把 Tuulik 拖进「应用程序」后，在终端运行 `xattr -dr com.apple.quarantine /Applications/Tuulik.app` 再打开即可；使用一行命令安装则不需要这一步。",
        },
      ],
    },
  },
  support: {
    eyebrow: "开源项目 · GPL-3.0",
    title: "请我喝杯咖啡",
    description:
      "如果 Tuulik 让你的收件箱安静了一些，欢迎请我喝杯咖啡，你的支持是我持续维护的动力。",
    kofiCta: "",
    kofiNote: "",
    wechatTrigger: "微信赞赏码",
    wechatModalTitle: "微信扫码 · 请我喝杯咖啡",
    wechatHint: "使用微信扫一扫赞赏支持 · Tuulik 始终免费开源。",
    wechatAlt: "JsonLee 的微信赞赏码",
    closeLabel: "关闭",
  },
  downloadPage: {
    eyebrow: "桌面端发行版",
    title: "下载 Tuulik",
    subtitle: "提供 macOS、Windows 与 Linux 原生桌面安装包。手机版（iOS / Android）正在规划中。",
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
    mobileRoadmapBadge: "规划中",
    mobileRoadmapBody:
      "Tuulik 当前仅发布桌面端，后续将推出 iOS 与 Android 客户端，延续本地优先、数据只存本机的体验。",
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
            body: "Tuulik 暂未经过 Apple 公证，首次打开前请在「终端」运行下面这行命令，然后双击打开。使用一行命令安装则无需这一步。",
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
          title: "重要操作需要你确认",
          body: "写信、归档、批量清理和删除账号数据等操作，都严格按你的明确指令或人工确认后执行，不会擅自改动你的邮箱。",
        },
      ],
    },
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
      features: "功能",
      download: "下载桌面端",
      changelog: "更新日志",
      privacy: "隐私权政策",
      terms: "服务条款",
      github: "GitHub",
      releases: "发行版",
      issues: "问题反馈",
      email: "lijunsong2@gmail.com",
    },
    license: "基于 GPL-3.0 开源 · 支持 macOS、Windows、Linux",
    copyright: "© 2026 JsonLee12138 · Tuulik",
  },
};
