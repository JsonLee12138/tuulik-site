import type { SiteCopy } from "./types";

export const ja: SiteCopy = {
  locale: "ja",
  localeLabel: "日本語",
  localeShortLabel: "日本語",
  htmlLang: "ja",
  meta: {
    homeTitle: "Tuulik — 静かなメール、ローカルAIの安心感",
    homeDescription:
      "Gmail・Outlook・iCloud・Yahoo!メール・IMAP対応の無料オープンソースデスクトップメールクライアント。重要なメールだけを通知し、要約・多言語翻訳・返信下書きをAIがサポート。メールはPC内に安全に保存されます。",
    downloadTitle: "Tuulik をダウンロード — macOS・Windows・Linux デスクトップ版",
    downloadDescription:
      "Tuulik 最新デスクトップ版インストーラー（macOS Apple Silicon / Intel、Windows、Linux）と SHA-256 チェックサム。モバイル版（iOS / Android）は開発計画中です。",
    changelogTitle: "更新履歴 — Tuulik リリースノート",
    changelogDescription: "GitHub Releases と同期した Tuulik デスクトップ版の更新履歴。",
    privacyTitle: "プライバシーポリシー — Tuulik",
    privacyDescription:
      "Tuulik プライバシーポリシーおよび Google API Services User Data Policy（Limited Use）準拠声明。ローカルファースト保存、OSキーチェーン暗号化、メール中継サーバーなし、オフにできるクラッシュ診断。",
    termsTitle: "利用規約 — Tuulik",
    termsDescription:
      "Tuulik デスクトップ版の GPL-3.0-only ライセンス、Paddle Merchant of Record 決済規約、およびフェアユースポリシー。",
    refundTitle: "返金ポリシー（14日間） — Tuulik",
    refundDescription:
      "任意の Tuulik Cloud AI（Paddle.com 決済）に関する14日間の返金ポリシーおよび解約方法のご案内。",
    sponsorTitle: "オープンソースを支援 — Tuulik",
    sponsorDescription:
      "GPL-3.0 デスクトップメールクライアント Tuulik の開発を任意で支援するページです。Tuulik Cloud AI および Paddle 決済とは完全に独立しています。",
    keywords:
      "Tuulik, AI メールクライアント, ローカルAI メール, プライバシー メールソフト, メール翻訳, Gmail デスクトップ, Outlook クライアント, 無料メールクライアント, Mac メール, Windows メール, オープンソース",
    ogImageAlt: "Tuulik — 静かなメール、ローカルAIの安心感",
    applicationSubCategory: "メール・仕事効率化クライアント",
    alternateNames: ["tuulik", "Tuulik Mail", "风铃"],
    featureList: [
      "3段階通知（即時・ダイジェスト・サイレント）で1クリックで好みをローカル学習",
      "海外メールの要約・対訳翻訳・返信ドラフト作成",
      "一括整理・アーカイブ・削除は必ず確認カードでユーザー承認",
      "Gmail・Outlook・iCloud・Yahoo!メール・Fastmail・IMAP に直接接続",
      "無料のオープンソースデスクトップアプリ、内蔵ローカルAIとOSキーチェーン暗号化対応",
    ],
  },
  nav: {
    logoAlt: "Tuulik ロゴ",
    home: "ホーム",
    features: "機能",
    pricing: "料金",
    safety: "プライバシー",
    download: "ダウンロード",
    changelog: "更新履歴",
    privacy: "プライバシー",
    installCta: "ダウンロード",
    languageLabel: "言語",
    sponsorLabel: "オープンソースを応援",
    sponsorTooltip: "コーヒーを1杯おごる",
    themeToDark: "ダークモードに切替",
    themeToLight: "ライトモードに切替",
    menu: "メニューを切替",
  },
  hero: {
    headline: "静かなメール、ローカルAIの安心感。",
    subcopy:
      "Gmail、Outlook、iCloud、Yahoo!メールをひとつの落ち着いたデスクトップアプリに。重要な連絡とノイズを見分け、要約・翻訳・返信下書きをサポート。アーカイブや削除は必ずあなたの確認後に行います。アプリ本体とローカルAIは無料、メールはPC内から出ません。",
  },
  smartDownload: {
    defaultLabel: "Tuulik をダウンロード",
    forOsLabel: {
      macos: "macOS 版をダウンロード",
      windows: "Windows 版をダウンロード",
      linux: "Linux 版をダウンロード",
    },
    archLabels: {
      macos: {
        aarch64: "Apple Silicon",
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
      title: "初回起動時の一手間（macOS）",
      body: "Tuulik は現在 Apple の公証準備中です。「アプリケーション」へ移動後に開けない場合は、ターミナルで次のコマンドを一度実行してください。",
      command: "xattr -dr com.apple.quarantine /Applications/Tuulik.app",
      copyLabel: "コピー",
      copiedLabel: "コピー済み",
      guideLabel: "インストール手順",
      dismissLabel: "閉じる",
    },
  },
  home: {
    titleStrip: {
      otherPlatforms: "その他のプラットフォーム・手順",
    },
    demo: {
      windowTitle: "Tuulik",
      sampleBadge: "インタラクティブデモ · サンプルデータ",
      restartTour: "ガイドをやり直す",
      desktopOnlyNote: "PCで開くと実際の操作デモをお試しいただけます",
      posterAlt:
        "Tuulik デスクトップ画面：左にメールボックス一覧、中央に自動分類されたメール、右に閲覧ペイン",
    },
    providers: {
      title: "いつものメールボックスをそのまま",
      subtitle: "公式サーバーへ直接暗号化接続。転送も中継サーバーもありません。",
      moreNote:
        "QQメール、NetEase 163/126、Naver Mail、Feishu、Alimail、その他標準IMAPにも完全対応。",
      items: [
        { id: "gmail", label: "Gmail" },
        { id: "outlook", label: "Outlook / 365" },
        { id: "icloud", label: "iCloud" },
        { id: "yahoo", label: "Yahoo!メール" },
        { id: "fastmail", label: "Fastmail" },
        { id: "custom", label: "その他 IMAP" },
      ],
    },
    features: {
      title: "気配りのあるAIを、静かな受信トレイに。",
      subtitle:
        "毎日たくさんのメールを処理する方のために。複雑なルール設定やコピペ作業はもう不要です。",
      interactiveBadge: "試してみる",
      pillars: {
        triage: {
          index: "01",
          title: "大切なメールだけを通知し、1クリックで好みを学習",
          body: "認証コードやセキュリティ通知、大事な連絡先だけはすぐに通知。業務アップデートはダイジェストに、メルマガや販促は静かに分類されます。分類を一度変えるだけで次回から自動で反映されます。",
          allTab: "すべて",
          labels: {
            instant: "即時",
            digest: "まとめ",
            silent: "静かに整理",
          },
          messages: [
            {
              tier: "instant",
              from: "田中 美咲",
              subject: "Re: Q1 提案書・お見積りの最終確認",
              time: "2分前",
              verdict: "即時通知",
            },
            {
              tier: "instant",
              from: "セキュリティ通知",
              subject: "ログイン確認コード: 849216（5分間有効）",
              time: "5分前",
              verdict: "即時通知",
            },
            {
              tier: "digest",
              from: "Linear",
              subject: "4件のタスクがレビュー待ちに移動しました",
              time: "28分前",
              verdict: "18:00 まとめ",
            },
            {
              tier: "digest",
              from: "Stripe 請求通知",
              subject: "領収書・請求明細 #INV-2026-1204",
              time: "1時間前",
              verdict: "18:00 まとめ",
            },
            {
              tier: "silent",
              from: "ウィークリーブリーフィング",
              subject: "第590号 — 今週の注目トピックとキャンペーン",
              time: "3時間前",
              verdict: "静かに保存",
            },
          ],
          learnPrompt: "この差出人からの今後の通知方法を1クリックで変更：",
          learnSender: "billing@cloudservice.example",
          learnDefaultTier: "silent",
          learnedTemplate: "ローカル学習済み · 今後 {sender} からのメールは「{tier}」へ",
        },
        language: {
          index: "02",
          title: "英語メールもそのまま要約・翻訳・返信ドラフト作成",
          body: "海外パートナーからの長い英文メールも、アプリ内で要点と自然な日本語訳を確認し、その場で返信の下書きまで作成できます。",
          tabs: {
            original: "原文（英語）",
            translated: "要約と日本語訳",
            reply: "返信下書き",
          },
          sender: "Sarah Jenkins · Northstar",
          senderEmail: "sarah@northstar.example",
          time: "14分前",
          originalLangBadge: "English",
          originalSubject: "Updated Q1 timeline & contract sign-off for the joint launch",
          originalBody:
            "Hi Alex,\n\nThanks again for the productive call earlier this week. I've attached the revised Q1 launch timeline and cost estimate. If everything looks good on your side, we can finalize the agreement by Friday.",
          translatedLangBadge: "日本語に翻訳済み",
          translatedSubject: "Q1 共同プロジェクトの最新スケジュールと契約確認",
          translatedBody:
            "健司様\n\n今週はお打ち合わせのお時間をいただきありがとうございました。修正版の Q1 公開スケジュールと概算見積もりを添付いたします。内容に問題なければ、今週金曜日までに最終契約書を確定できればと存じます。",
          summaryTitle: "要点",
          summaryBullets: [
            "添付の修正版 Q1 スケジュールと見積もりを確認",
            "問題なければ今週金曜日までに最終契約を締結予定",
          ],
          replyBadge: "下書き準備完了 · 送信前にご確認",
          replyToLabel: "宛先：Sarah Jenkins <sarah@northstar.example>",
          replyDraft:
            "Hi Sarah,\n\nThank you for sending over the revised timeline and estimate. I'll review the details today and confirm by Thursday so we stay on track for Friday.\n\nBest regards,\nKenji",
          replySendNote: "AI が勝手に送信することはありません。編集してからご自身で送信できます。",
        },
        approval: {
          index: "03",
          title: "片付けは AI に任せて、決定権はあなたの手元に",
          body: "未読の請求書まとめや古い販促メールの一括整理もスムーズ。大切な連絡先はホワイトリストで保護され、アーカイブや削除は必ず確認カードの承認を待ちます。",
          batches: [
            {
              id: "promos",
              label: "セール・販促メール",
              sender: "offers@retail-weekly.example",
              count: 128,
            },
            {
              id: "digests",
              label: "終了したイベント案内",
              sender: "events@summit.example",
              count: 43,
            },
          ],
          protectedSender: "田中 美咲 · 経理・法務",
          protectedBadge: "保護対象",
          actionTemplate: "{count}件をプレビューして整理",
          emptyAction: "対象を選択してください",
          confirmedTitle: "最終確認画面に進みました",
          confirmedNote: "承認するまで削除されません。保護対象の差出人は常に除外されます。",
          assistantPrompt: "先週の販促メルマガ14件をアーカイブして",
          pendingTitle: "販促メール 14件をアーカイブ",
          pendingBadge: "承認待ち",
          confirmBtn: "実行する",
          rejectBtn: "キャンセル",
          approvedMsg: "完了しました · 14件をアーカイブしました。",
          rejectedMsg: "キャンセルしました · メールは変更されていません。",
          resetBtn: "もう一度試す",
        },
        privacy: {
          index: "04",
          title: "プライバシーはローカルに。アプリ無料、AIは自由に選択。",
          body: "メール中継サーバーを使わず、TLS/SSL でメールプロバイダへ直接接続。内蔵ローカル AI やお手持ちの API キーは無料で利用でき、設定の手間を省きたい方向けに任意の Tuulik Cloud AI も提供しています。",
          deviceLabel: "あなたのPC",
          deviceSub: "ローカル保存 · OSキーチェーン暗号化",
          badge: "直接暗号化接続 · メール中継サーバー 0",
          providers: [
            { id: "gmail", label: "Gmail" },
            { id: "outlook", label: "Outlook" },
            { id: "icloud", label: "iCloud" },
            { id: "yahoo", label: "Yahoo!メール" },
          ],
          tiers: {
            freeTitle: "デスクトップ版 + ローカルAI / 自分のAPIキー",
            freeBadge: "無料・OSS",
            freeBody:
              "すべての基本機能、内蔵ローカルモデル、お持ちの API キー連携を GPL-3.0 のもと無料で利用できます。",
            managedTitle: "任意の Tuulik Cloud AI",
            managedBadge: "月額 ¥680〜",
            managedBody:
              "モデル導入やキー管理なしで、要約・翻訳・下書き作成をすぐ使える税別サブスクリプションです（決済時に税額計算）。",
            managedLinkLabel: "料金を見る",
          },
        },
      },
    },
    install: {
      title: "もっと静かな受信トレイへ。",
      subtitle:
        "macOS・Windows・Linux 対応の無料デスクトップアプリ。1分で最初のメールボックスを接続できます。",
      cliHint: "コマンドラインでのインストールをご希望ですか？",
      cliLinkLabel: "ダウンロードページでコマンドとチェックサムを見る",
      commandLabel: "1行コマンドでインストール（お使いの環境を自動判定）",
      tabs: {
        unix: "macOS · Linux",
        windows: "Windows",
      },
      detectedTag: "お使いの環境",
      copy: "コピー",
      copied: "コピー済み",
      allPackages: "すべてのインストーラーと手順",
    },
    founderNote: {
      eyebrow: "Tuulik を作った理由",
      title: "大切なメールを、ある会社の存続に委ねる必要はありません。",
      paragraphs: [
        "多くの AI メールサービスは、メール全体を開発元のクラウドへ預けることと、サーバー費用を賄う高額な月額課金を前提としています。モデルが高価だった時期にはそれなりに合理的でした。でも今は実行のコストが大きく下がり、自分の判断と確認権を外部クラウドに預け切る理由は薄れています。",
        "Tuulik はメールプロバイダへ直接接続し、メールを預かる中継サーバーを持たないため、万が一更新が止まってもあなたの受信トレイはそのまま使い続けられます。アプリ本体はこれからも無料・オープンソースで提供し、任意で選べる Tuulik Cloud AI がキー管理の手間を省きつつ長期的な開発を支えます。",
      ],
      signature: "— JsonLee12138（Tuulik 開発者）",
    },
    faq: {
      title: "よくある質問",
      items: [
        {
          q: "Tuulik は無料ですか？",
          a: "はい。デスクトップアプリ本体は GPL-3.0-only ライセンスのもと完全無料でオープンソースです。内蔵のローカル AI やご自身の API キーも無料で利用できます。設定の手間を省きたい方向けに、任意の有料 Tuulik Cloud AI（月額 ¥680〜・税別・いつでも解約可能）も提供しています。",
          link: {
            label: "料金を見る",
            href: "/ja/pricing/",
          },
        },
        {
          q: "スマートフォン版はありますか？",
          a: "iOS・Android 版は開発計画中です。Tuulik は標準の IMAP で整理やアーカイブを行うため、PC で整えた受信トレイは、スマホ標準の Gmail や Apple メールでもそのままスッキリした状態でお使いいただけます。",
        },
        {
          q: "どのメールサービスに対応していますか？",
          a: "Gmail / Google Workspace、Outlook / Microsoft 365、iCloud、Yahoo!メール、Fastmail、Naver Mail、QQメール、NetEase 163/126、Feishu、Alimail、その他標準的な IMAP メールに対応しています。",
        },
        {
          q: "メールデータはどこに保存されますか？",
          a: "お使いの PC 内のみに保存されます。メール中継サーバーはなく、認証情報も OS のキーチェーンで保護されたうえでローカルに暗号化保存されます。",
        },
        {
          q: "Gmail のアクセス権限は何に使われますか？",
          a: "PC 上でメールを送受信・同期・検索・整理し、接続中のメールアドレスを表示するためだけに使用します。連絡先・カレンダー・ドライブにはアクセスせず、広告や AI の学習にも一切利用・販売・共有しません。要約や翻訳・下書きを明示的に実行した場合のみ、選択した1通が指定先の AI サービスへ直接送信されます。",
          link: {
            label: "プライバシーポリシー",
            href: "/ja/privacy/",
          },
        },
        {
          q: "利用統計やクラッシュレポートは送信されますか？",
          a: "行動分析や広告トラッキング、メール内容の収集は一切行いません。不具合修正のため、個人情報を除去した最小限のエラー診断（Sentry）を許可リストのイベントコードのみ送信しますが、「設定 → プライバシー」からいつでもオフにできます。",
        },
        {
          q: "macOS で「壊れている」または「開発元を確認できない」と表示されたら？",
          a: "macOS 版は Apple の公証準備中です。「アプリケーション」に移動した後、ターミナルで `xattr -dr com.apple.quarantine /Applications/Tuulik.app` を一度実行してから開いてください。ダウンロードページの1行コマンドを使えばこの手順は不要です。",
        },
      ],
    },
  },
  sponsorPage: {
    eyebrow: "個人開発 · GPL-3.0-only",
    title: "Tuulik を静かでローカルなまま、独立して育て続ける。",
    subtitle:
      "クラウド囲い込みや投資家のプレッシャーに頼らずメールアプリを作るのは、意図的な選択です。デスクトップ版・ローカル AI・BYOK は永久無料。もし少し静かな朝を取り戻す役に立ったなら、ここでコーヒーを1杯おごってください。",
    whatItFundsTitle: "1杯のコーヒーが実際に支えるもの",
    whatItFunds: [
      {
        title: "ローカルファーストの OSS コア",
        body: "直接 IMAP 同期、SQLite + FTS5 検索、OS キーチェーン暗号化、承認カードを GPL-3.0-only で維持します。",
      },
      {
        title: "マルチプラットフォーム配布と署名",
        body: "macOS・Windows・Linux のビルド保守や、今後の Apple 公証・配布基盤の維持費用にあてます。",
      },
      {
        title: "焦らず丁寧に磨く開発時間",
        body: "細かな使い勝手の修正や分類精度の改善に時間をかけ、ノイズを増やすだけの機能は作らない姿勢を守ります。",
      },
    ],
    freeWaysTitle: "お金を使わなくても大きな応援になります",
    freeWays: [
      { label: "GitHub で Star を付ける", href: "https://github.com/JsonLee12138/Tuulik" },
      { label: "不具合やアイデアを報告", href: "https://github.com/JsonLee12138/Tuulik/issues" },
    ],
    separationTitle: "商用課金および Paddle とは完全に独立しています",
    separationBody:
      "任意の寄付・支援は GPL-3.0-only のオープンソース版開発を応援するためのものです。商用利用権やホスト型 AI クレジットは付与されず、Tuulik Cloud AI の有料プランとは一切無関係であり、Paddle.com を通じて処理されません。",
    pricingRedirectLabel: "設定不要のホスト型 AI・適格請求書・14日間返金ポリシーをお求めの場合：",
    pricingRedirectCta: "Tuulik Cloud AI の料金を見る",
    channelsTitle: "任意の支援チャネル",
    kofiTitle: "Ko-fi でコーヒーを1杯おごる",
    kofiBody:
      "Ko-fi を通じた一回限りの任意の応援です。定期課金やアカウント登録は不要で、オープンソース開発を純粋に応援できます。",
    kofiCta: "コーヒーをおごる",
    kofiCaption: "一回限りの任意の応援 · 商用特典なし",
    wechatTitle: "",
    wechatBody: "",
    wechatAlt: "",
    wechatCaption: "",
  },
  downloadPage: {
    eyebrow: "デスクトップ版リリース",
    title: "Tuulik をダウンロード",
    subtitle:
      "macOS・Windows・Linux 向けの無料オープンソース版。任意の Tuulik Cloud AI は料金ページでご確認いただけます。iOS / Android 版は計画中です。",
    channelStable: "安定版",
    channelBeta: "Beta プレビュー",
    publishedLabel: "公開日",
    recommendedBadge: "お使いの環境におすすめ",
    detectedLabel: "判定結果",
    downloadBtn: "ダウンロード",
    otherFormatsLabel: "同じアーキテクチャの他の形式",
    cliToggleLabel: "コマンドラインでインストール（macOS / Linux / Windows）",
    allPlatformsToggleShow: "すべてのプラットフォーム・形式を表示",
    allPlatformsToggleHide: "一覧を閉じる",
    verifyTitle: "ファイルの整合性を確認",
    verifyBody:
      "すべてのリリースに個別の `.sha256` ファイルと `SHA256SUMS` を GitHub Releases に添付しています。",
    checksumBtn: "SHA256SUMS をダウンロード",
    releaseNotesBtn: "GitHub Release",
    noArtifacts: "このチャンネルにはまだパッケージがありません。",
    mobileRoadmapTitle: "モバイルアプリ（iOS・Android）",
    mobileRoadmapBadge: "計画中",
    mobileRoadmapBody:
      "現在はデスクトップ版のみ提供中です。IMAP で整理結果が同期されるためスマホ標準アプリでも快適に確認できます。ネイティブ iOS / Android 版も順次開発予定です。",
    mobileTargets: ["iOS（iPhone / iPad）— 計画中", "Android — 計画中"],
    sourceLabels: {
      "client-hints": "Client Hints",
      ua: "User-Agent",
      webgl: "WebGL GPU 判定",
      default: "デフォルト推定",
    },
    archLabels: {
      aarch64: "ARM64 / Apple Silicon",
      x86_64: "x86_64（64ビット）",
      universal: "ユニバーサル",
    },
    guide: {
      title: "インストール手順",
      copyCommand: "コピー",
      copiedCommand: "コピー済み",
      os: {
        macos: [
          {
            title: ".dmg をダウンロード",
            body: "M1 以降の Mac は Apple Silicon、以前の Mac は Intel を選んでください（上のボタンは自動選択されます）。",
          },
          {
            title: "「アプリケーション」へドラッグ",
            body: ".dmg を開き、Tuulik をアプリケーションフォルダへ移動します。",
          },
          {
            title: "初回起動前に検疫属性を解除",
            body: "Apple 公証準備中のため、初回のみターミナルで以下を実行してから起動してください。上の1行コマンドを使えば不要です。",
            commands: ["xattr -dr com.apple.quarantine /Applications/Tuulik.app"],
          },
        ],
        windows: [
          {
            title: "インストーラーをダウンロード",
            body: "一般的な PC は x64、ARM 搭載機は ARM64 を選択してください（-setup.exe 推奨）。",
          },
          {
            title: "インストーラーを実行",
            body: "ダブルクリックして実行します。「Windows によって PC が保護されました」と表示された場合は「詳細情報」→「実行」を押してください。",
          },
          {
            title: "Tuulik を起動",
            body: "スタートメニューから起動し、最初のメールアカウントを追加します。",
          },
        ],
        linux: [
          {
            title: "ディストリビューションに合う形式を選択",
            body: "Debian / Ubuntu は .deb、Fedora / RHEL は .rpm、その他は AppImage が便利です。",
          },
          {
            title: "インストールまたは起動",
            body: "パッケージマネージャーで導入するか、AppImage に実行権限を付与して起動します。",
            commands: [
              "sudo apt install ./tuulik-*.deb",
              "sudo dnf install ./tuulik-*.rpm",
              "chmod +x tuulik-*.AppImage && ./tuulik-*.AppImage",
            ],
          },
          {
            title: "Tuulik を起動",
            body: "アプリメニューから起動し、最初のメールアカウントを追加します。",
          },
        ],
      },
    },
  },
  changelogPage: {
    eyebrow: "リリース履歴",
    title: "更新履歴",
    subtitle: "GitHub Releases から同期したデスクトップ版の機能追加と修正記録。",
    liveSyncedBadge: "GitHub Releases と同期済み",
    bundledBadge: "ビルド時スナップショット",
    prereleaseBadge: "Beta",
    stableBadge: "安定版",
    filterStable: "安定版",
    filterAll: "すべて",
    filterBeta: "Beta",
    viewOnGithub: "GitHub でリリースを見る",
    emptyState: "更新履歴はまだありません。",
    sectionLabels: {
      features: "新機能",
      fixes: "修正",
      improvements: "主な変更点",
    },
  },
  privacyPage: {
    eyebrow: "法務・コンプライアンス",
    title: "プライバシーポリシー",
    subtitle:
      "Tuulik デスクトップメールクライアント、公式サイト、および任意の Tuulik Cloud AI におけるデータの取り扱いについて説明します。",
    effectiveDate: "最終更新日：2026年12月28日",
    limitedUseBadge: "Google API Services User Data Policy（Limited Use）準拠",
    tocTitle: "目次",
    facts: [
      { label: "データ管理者", value: "Junsong Li（Tuulik / JsonLee12138）" },
      { label: "事業形態", value: "Individual / Sole Proprietor" },
      { label: "国 / 地域", value: "China" },
      {
        label: "連絡先",
        value: "lijunsong2@gmail.com",
        href: "mailto:lijunsong2@gmail.com",
      },
    ],
    overview: {
      title: "プライバシーとセキュリティの要点",
      items: [
        {
          title: "メールはPC内のみに保存",
          body: "メールプロバイダへ直接接続し、同期した本文・添付ファイル・検索インデックスはすべて端末内に保存されます。メールを預かるサーバーはありません。",
        },
        {
          title: "認証情報はローカルで暗号化",
          body: "Google OAuth トークンなどの認証情報は OS 標準キーチェーンで保護された暗号化ストレージに保存され、外部へ送信されません。",
        },
        {
          title: "Google データはメール用途のみ",
          body: "Gmail 権限はローカルでの送受信・同期・検索・整理のみに使用し、広告や AI 学習への利用・販売・共有は一切行いません。",
        },
        {
          title: "オフにできる透明なエラー診断",
          body: "行動分析や広告トラッキングはゼロ。個人情報を除去したクラッシュ診断（Sentry）は許可コードのみ送信し、「設定 → プライバシー」で停止できます。",
        },
      ],
    },
    sections: [
      {
        id: "overview",
        heading: "1. 概要・データ管理者・ローカルファースト構成",
        paragraphs: [
          "本プライバシーポリシーは、オープンソースのデスクトップメールクライアント Tuulik、任意の Tuulik Cloud AI ゲートウェイ、および公式サイト https://tuulik.jsonlee12138.com/（料金：https://tuulik.jsonlee12138.com/ja/pricing/、利用規約：https://tuulik.jsonlee12138.com/ja/terms/）に適用されます。開発・運営は中国を拠点とする個人事業主 Junsong Li（Tuulik / GitHub: JsonLee12138、連絡先：lijunsong2@gmail.com）が行っています。公式サイトの閲覧やダウンロードにアカウント登録は不要です。",
          "Tuulik はお客様のPC上で直接動作し、TLS/SSL で暗号化された通信によりメールプロバイダへ直接接続します。メール中継サーバー、行動分析ツール、広告トラッカー、またはメールや OAuth 認証情報を保持するリモートデータベースは運用していません。クラッシュ修正のための任意・匿名化済みエラー診断（Sentry）については第5条で説明しており、「設定 → プライバシー」からいつでも無効化できます。",
        ],
      },
      {
        id: "google-data-accessed",
        heading: "2. アクセス・処理する Google ユーザーデータ",
        paragraphs: [
          "Google OAuth 2.0 を用いて Gmail または Google Workspace を接続する際、Tuulik はデスクトップメールクライアントとして必要最小限の権限のみを要求します：",
        ],
        bullets: [
          "`openid` および `email`（`https://www.googleapis.com/auth/userinfo.email`）：接続アカウント識別のためメールアドレスとIDを読み取ります。",
          "`https://mail.google.com/`：オフライン検索・同期・フォルダ管理・送受信のための標準 IMAP / SMTP XOAUTH2 権限です。",
          "取得しないデータ：Google コンタクト、カレンダー、ドライブ、フォト、ブラウザ履歴、広告識別子には一切アクセスしません。",
        ],
      },
      {
        id: "how-data-is-used",
        heading: "3. 利用目的と禁止事項への準拠",
        paragraphs: [
          "Google ユーザーデータは端末上でのメールクライアント機能提供のみに使用し、Google API 利用規約を厳守します：",
        ],
        bullets: [
          "Google IMAP/SMTP サーバーと端末間でのフォルダ・スレッド・ラベル・添付ファイル・下書きの同期。",
          "SQLite + FTS5 による端末内での高速オフライン全文検索インデックス構築。",
          "ユーザーの明示的な操作・承認に基づいた作成・返信・転送・アーカイブ・一括整理。",
          "ローカルルールまたはローカル推論による即時／まとめ／静かに整理の3段階分類。",
          "禁止用途の保証：広告配信、データ販売、信用評価、汎用 AI/ML モデルの学習、画像生成や非同意の性的画像（NCII）生成には一切使用しません。",
        ],
      },
      {
        id: "storage-security",
        heading: "4. ローカル保存と暗号化保護",
        paragraphs: [
          "同期されたメールメタデータ・添付キャッシュ・本文・全文検索インデックスは、端末内のアプリデータフォルダ（`tuulik.db` SQLite データベース）のみに保存されます。",
          "OAuth 2.0 トークンおよび認証情報は、OS 標準キーチェーン（macOS Keychain、Windows Credential Manager、Linux Secret Service）の32バイトルート鍵から派生した HMAC-SHA256 サブ鍵と AAD を用いて AES-256-GCM で暗号化保存され、メモリ解放時にゼロ消去（zeroize）されます。",
        ],
      },
      {
        id: "sharing-ai",
        heading: "5. 第三者共有・クラッシュ診断・任意の Tuulik Cloud AI",
        paragraphs: [
          "Tuulik はメール内容および Google ユーザーデータを広告主、データブローカー、分析事業者その他いかなる第三者にも販売・貸与・開示・共有しません。",
          "任意のクラッシュ・エラー診断（Sentry）：v1.4.0 以降、レート制限された単一 Rust 経路より PII を除去した診断イベントを Sentry へ送信します。送信内容は許可リスト上のエラーコード、アプリバージョン、OS種別のみであり、件名・本文・添付・メールアドレス・OAuth トークンは厳格に除外されます。「設定 → プライバシー」からいつでもオフにできます（初期値：オン）。",
          "標準のルール分類（L0）およびローカルモデル（L1 Laya ONNX / 内蔵 llama-server Qwen モデル）は端末内で完結します。ユーザーが外部 AI API、ローカル CLI、または任意の Tuulik Cloud AI を明示的に有効化して要約・翻訳・下書きを要求した場合に限り、その1件の処理に必要な最小限のマスク済みコンテキストがゲートウェイおよび上流モデルへ送信されます。",
          "Tuulik Cloud AI はサーバーにメール本文を保存せず、Google ユーザーデータを AI 学習に一切利用しません（Google Limited Use 準拠）。認証・不正利用防止・契約確認のため、注文/サブスクリプションID・ステータス・有効期限・購入者メール・ハッシュ化コード等の最小限の非メールメタデータのみを保持します。",
        ],
      },
      {
        id: "payment-data",
        heading: "6. 決済・請求データの取り扱い（Paddle.com）",
        paragraphs: [
          "開発者はお客様のクレジットカード番号、CVV、銀行口座情報を閲覧・収集・保存しません。",
          "決済、請求先住所、税金計算、および請求書発行は Merchant of Record である Paddle.com が同社のプライバシーポリシーに従って処理します。当方バックエンドは権限付与に必要な非機密 Webhook 情報（取引/購読ID・状態・有効期限・購入者メール）のみを受信します。",
        ],
        links: [
          {
            label: "Paddle プライバシーポリシー",
            href: "https://www.paddle.com/legal/privacy",
            external: true,
          },
          {
            label: "Paddle 購入者規約",
            href: "https://www.paddle.com/legal/terms",
            external: true,
          },
        ],
      },
      {
        id: "website-storage",
        heading: "7. 公式サイトのアクセスログとブラウザ保存領域",
        paragraphs: [
          "公式サイトは Cloudflare Workers / Pages で稼働しており、セキュリティおよび地域ルーティングのため基本的な HTTP アクセスログ（IP・パス・時刻・User-Agent）を処理する場合があります。サードパーティのクロスサイト広告 Cookie は使用していません。",
        ],
        bullets: [
          "`localStorage`：テーマ設定（`tuulik-theme`）および選択言語（`tuulik-locale`）を保存します。",
          "`sessionStorage`：リリース情報と地域別料金表示用の国コード（`tuulik-region-country-v1`）を一時キャッシュします。",
        ],
      },
      {
        id: "limited-use",
        heading: "8. Google API Services User Data Policy（Limited Use）",
        paragraphs: [
          "Google API から受け取った情報の利用および他アプリへの転送は、Google API Services User Data Policy（Limited Use 要件を含む）を厳格に遵守します。",
        ],
        link: {
          label: "Google API Services User Data Policy 原文",
          href: "https://developers.google.com/terms/api-services-user-data-policy",
        },
      },
      {
        id: "retention-deletion",
        heading: "9. データ保持期間・削除・GDPR / CCPA の権利",
        paragraphs: [
          "ローカルメール保持：同期メールと認証情報はすべて端末内のみに保存され、開発者サーバー上には一切保持しません。アカウント削除またはローカルデータ消去により即座に完全削除されます。",
          "クラウドメタデータ保持：契約/課金メタデータは有効期間中および法令・税務上必要な期間のみ保持し、不正防止ログは通常30日以内に削除します。",
          "適用されるプライバシー法（GDPR / CCPA 等）に基づき、lijunsong2@gmail.com へご連絡いただくことで保持メタデータの開示・訂正・削除を申請できます（30日以内に回答します）。",
        ],
        bullets: [
          "アプリ内でのアカウント削除：Tuulik の設定から Gmail アカウントを削除すると、暗号化トークン・キャッシュ・検索インデックスが直ちに消去されます。",
          "ローカルフォルダの手動削除：Tuulik のローカルデータディレクトリを削除することで全オフラインデータが消去されます。",
          "Google 側での権限取り消し：https://myaccount.google.com/permissions からいつでも取り消せます。",
        ],
        link: {
          label: "Google アカウントの権限管理を開く",
          href: "https://myaccount.google.com/permissions",
        },
      },
      {
        id: "scope-contact",
        heading: "10. 対象プラットフォーム・改定・お問い合わせ",
        paragraphs: [
          "現在はデスクトップ版（macOS・Windows・Linux）を対象としています。今後のモバイル版（iOS・Android）でも同一のローカルファースト暗号化方針を継承します。重要な変更は https://tuulik.jsonlee12138.com/ja/privacy/ にて更新日とともに公表します。",
          "本ポリシーや Google API データの取り扱いに関するご質問は、Junsong Li（Tuulik / JsonLee12138、lijunsong2@gmail.com）までお問い合わせください。",
        ],
        link: {
          label: "lijunsong2@gmail.com へメールする",
          href: "mailto:lijunsong2@gmail.com",
        },
      },
    ],
    relatedLinksHeading: "関連ページ",
  },
  termsPage: {
    eyebrow: "法務",
    title: "利用規約",
    subtitle:
      "Tuulik デスクトップアプリ、公式サイト、および任意の有料 Tuulik Cloud AI サービスのご利用条件です。",
    effectiveDate: "最終更新日：2026年12月28日",
    tocTitle: "目次",
    facts: [
      { label: "運営者", value: "Junsong Li（Tuulik / JsonLee12138）" },
      { label: "事業形態", value: "Individual / Sole Proprietor" },
      { label: "国 / 地域", value: "China" },
      {
        label: "連絡先",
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
          label: "返金ポリシー（14日間）",
          href: "/ja/refund/",
        },
      ],
    },
    sections: [
      {
        id: "operator-license",
        heading: "1. 運営者情報・オープンソースと有料サービスの境界",
        paragraphs: [
          "Tuulik（https://tuulik.jsonlee12138.com）は中国を拠点とする個人事業主 Junsong Li（Tuulik / GitHub: JsonLee12138、連絡先：lijunsong2@gmail.com）が運営しています。",
          "本規約ではオープンソースソフトウェアと任意の商用サービスを明確に区分します：",
        ],
        bullets: [
          "Tuulik デスクトップアプリおよび Rust コア：GNU General Public License v3.0（GPL-3.0-only）の下で公開される無料オープンソースソフトウェアです。ローカル同期・内蔵ローカル AI・BYOK は無料で利用できます。",
          "Tuulik Cloud AI（任意の有料サービス）：設定不要の分類・要約・翻訳・下書きを提供する独立したホスト型 AI ゲートウェイであり、本規約が適用されます。",
          "公式サイト（`tuulik-site`）：MIT ライセンスの下で公開されています。",
        ],
      },
      {
        id: "mor",
        heading: "2. Merchant of Record（Paddle.com）",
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
        heading: "3. 料金・自動更新サブスクリプション・解約",
        paragraphs: [
          "料金ページ（https://tuulik.jsonlee12138.com/ja/pricing/）の表示価格はすべて税別です（Tax-exclusive）。適用される VAT / 売上税 / JCT は決済画面で Paddle.com が請求先住所に基づき自動計算し加算します。",
          "サブスクリプションは月額または年額の前払いで解約するまで自動更新されます。価格改定がある場合は次回更新前に事前通知を行います。",
        ],
        bullets: [
          "解約方法：注文領収書メール内の Paddle Customer Portal リンク、または lijunsong2@gmail.com へのメールでいつでも解約できます。",
          "解約後の扱い：次回以降の請求は停止され、現在の請求期間終了まで利用できます。返金は14日間の返金ポリシーに従います。",
          "期限終了後：ローカルデスクトップアプリ、IMAP/SMTP、ローカル AI、BYOK は制限なく継続利用できます。",
        ],
        links: [
          { label: "料金を見る", href: "/ja/pricing/" },
          { label: "返金ポリシー（14日間）", href: "/ja/refund/" },
        ],
      },
      {
        id: "fair-use",
        heading: "4. フェアユースポリシー（FUP）",
        paragraphs: [
          "安定したサービス提供のため、Tuulik Cloud AI は3段階の利用枠（`Normal` → `Light Mode` → `Limit Reached`）を適用します。以下の不正利用が確認された場合、利用を停止または終了することがあります：",
        ],
        bullets: [
          "自動化スクリプトやボットによる過剰なリクエスト・攻撃行為。",
          "Tuulik クライアント外からの汎用 LLM プロキシとしての不正利用。",
          "レート制限・認証・課金機構のリバースエンジニアリングや回避行為。",
          "サブスクリプション・コード・アクセス権の転売または第三者との共有。",
          "違法・権利侵害・詐欺的な目的での利用。",
        ],
      },
      {
        id: "user-responsibility",
        heading: "5. ローカル動作・ユーザー承認・免責事項",
        paragraphs: [
          "Tuulik はお客様の端末上で動作し、サードパーティのメールプロバイダ（Gmail、Outlook、iCloud、Yahoo!メール、Fastmail、Naver、NetEase、QQメールなど）およびお客様が設定した AI サービスへ直接接続します。",
          "端末のセキュリティ管理、各メールサービスの規約遵守、および一括整理・完全削除・送信などの不可逆操作の事前承認はお客様の責任となります。",
          "本ソフトウェアおよび Tuulik Cloud AI は「現状有姿（AS IS）」および「提供可能な状態（AS AVAILABLE）」で提供され、商品性・特定目的適合性を含めいかなる保証も行いません。重要なメールは常にメールプロバイダ側でバックアップしてください。",
        ],
      },
      {
        id: "contact",
        heading: "6. 規約の更新とお問い合わせ",
        paragraphs: [
          "重要な改定は https://tuulik.jsonlee12138.com/ja/terms/ にて発効日とともに公表します。",
          "本規約や Tuulik Cloud AI に関するお問い合わせは Junsong Li（lijunsong2@gmail.com）または GitHub Issues（https://github.com/JsonLee12138/Tuulik/issues）までご連絡ください。",
        ],
        links: [
          {
            label: "lijunsong2@gmail.com へメールする",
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
    relatedLinksHeading: "関連ページ",
  },
  refundPage: {
    eyebrow: "決済・返品",
    title: "返金ポリシー",
    subtitle:
      "任意の Tuulik Cloud AI における14日間の返金ポリシーおよびサブスクリプション解約手順です。",
    effectiveDate: "最終更新日：2026年12月28日",
    tocTitle: "目次",
    facts: [
      { label: "返金期間", value: "購入から14日間" },
      { label: "Merchant of Record", value: "Paddle.com" },
      { label: "運営者", value: "Junsong Li（Tuulik）" },
      {
        label: "サポート",
        value: "lijunsong2@gmail.com",
        href: "mailto:lijunsong2@gmail.com",
      },
    ],
    callout: {
      title: "Paddle Buyer Terms に準拠",
      body: "Tuulik Cloud AI のご注文はすべて Merchant of Record である Paddle.com が処理します。返金対応は14日間の返金ポリシーおよび Paddle Buyer Terms（EU/UK の法定撤回権を含む）に準拠します。",
      links: [
        {
          label: "Paddle Buyer Terms",
          href: "https://www.paddle.com/legal/terms",
          external: true,
        },
        {
          label: "料金を見る",
          href: "/ja/pricing/",
        },
      ],
    },
    sections: [
      {
        id: "window",
        heading: "1. 14日間の返金ポリシー",
        paragraphs: [
          "Paddle.com を通じて決済された Tuulik Cloud AI のご注文には、Paddle Buyer Terms および適用される消費者保護法（EU/UK の法定撤回権を含む）に準拠した14日間の返金ポリシーが適用されます。",
          "ご満足いただけない場合、取引日から14暦日以内に返金をご請求いただけます。",
        ],
      },
      {
        id: "how-to-request",
        heading: "2. 返金のご申請方法",
        paragraphs: ["以下のいずれかの方法で申請できます："],
        bullets: [
          "Paddle セルフサービス：注文領収書メール内の Customer Portal / サポートリンクから直接申請できます。",
          "メール連絡：Paddle の取引ID（Transaction ID）と購入時のメールアドレスを添えて lijunsong2@gmail.com までご連絡ください。",
        ],
        links: [
          {
            label: "lijunsong2@gmail.com へメールする",
            href: "mailto:lijunsong2@gmail.com",
          },
        ],
      },
      {
        id: "timelines",
        heading: "3. 返金処理の目安",
        paragraphs: ["承認後、Paddle.com より元のお支払い方法へ返金されます："],
        bullets: [
          "クレジットカード / デビットカード：通常 3〜5 営業日（カード会社により最大 5〜10 営業日）。",
          "PayPal：通常48時間以内。",
        ],
      },
      {
        id: "cancellation",
        heading: "4. 自動更新サブスクリプションの解約",
        paragraphs: [
          "月額・年額プランは領収書メール内の Paddle Customer Portal または lijunsong2@gmail.com へのご連絡でいつでも解約できます。",
        ],
        bullets: [
          "解約すると次回以降の自動課金は直ちに停止します。",
          "課金から14日以内の場合は第1条に基づき返金を申請できます。",
          "14日を過ぎた場合は次回請求を行わず、現在の請求期間終了まで利用を継続できます。",
          "解約・終了後も GPL-3.0-only の無料デスクトップアプリ、ローカル AI、BYOK は通常通り利用できます。",
        ],
      },
      {
        id: "fair-use-exceptions",
        heading: "5. 不正防止および法令遵守",
        paragraphs: [
          "返金適格性は Paddle Buyer Terms（https://www.paddle.com/legal/terms）に従います。反復的な返金乱用やフェアユースポリシー違反・不正チャージバックが確認された場合、適用法令の許す範囲で審査・対応する場合があります。",
        ],
        links: [
          {
            label: "Paddle Buyer Terms",
            href: "https://www.paddle.com/legal/terms",
            external: true,
          },
          {
            label: "利用規約",
            href: "/ja/terms/",
          },
        ],
      },
    ],
    relatedLinksHeading: "関連ページ",
  },
  footer: {
    logoAlt: "Tuulik マーク",
    etymologyTitle: "Tuulik · 風鈴",
    etymologyBody:
      "エストニア語で「風車」を意味する言葉に由来します（中国語名は「風鈴」）。本当に大切なときだけ澄んだ音を鳴らし、残りの時間に静けさと集中を残します。",
    groups: {
      product: "プロダクト",
      legal: "プライバシー・規約",
      community: "オープンソース",
    },
    links: {
      features: "機能",
      pricing: "料金",
      download: "デスクトップ版をダウンロード",
      changelog: "更新履歴",
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      refund: "返金ポリシー",
      sponsor: "スポンサー",
      github: "GitHub",
      releases: "リリース",
      issues: "Issue 報告",
      email: "lijunsong2@gmail.com",
    },
    morNotice:
      "Tuulik Cloud AI の決済・請求書・返金は Paddle.com（Merchant of Record）が処理します。",
    license: "GPL-3.0-only オープンソース · macOS・Windows・Linux 対応",
    copyright: "© 2026 Junsong Li (JsonLee12138) · Tuulik",
  },
};
