import type { PricingCopy } from "./types";

export const jaPricing: PricingCopy = {
  meta: {
    title: "料金 — Tuulik と任意の Tuulik Cloud AI",
    description:
      "Tuulik デスクトップ版・ローカル AI・BYOK・MCP サーバーは GPL-3.0-only のもと永久無料。任意の Tuulik Cloud AI は月額 ¥680〜（税別・決済時に税額計算・いつでも解約可能・14日間返金対応）。",
  },
  hero: {
    eyebrow: "誠実な料金体系 · OSS 本体は永久無料",
    titleLine1: "アプリ本体は永久 ¥0。",
    titleLine2: "手間を省きたい方だけクラウドAIを。",
    subtitle:
      "以前の AI メールアプリが高額な月額課金と全メールのクラウド預託を前提にしていたのには理由がありました。モデルが高価だったからです。でも今、実行のコストは大きく下がり、本当に希少なのはあなた自身の判断と確認です。アプリ本体・ローカル AI・自分の API キー連携（BYOK）は ¥0 のまま。キー管理やモデル導入を省きたいときだけ Tuulik Cloud AI をお選びください。",
    badges: [
      "税別（決済時計算）",
      "いつでも解約可能",
      "14日間返金ポリシー",
      "Paddle.com 請求書対応",
    ],
  },
  currencySelector: {
    autoRegionHint: "お住まいの地域に応じて通貨と決済方式が自動表示されます。",
    paddleHint:
      "表示価格は税別です。適用される VAT / 売上税 / 消費税（JCT）は決済画面で Paddle.com（Merchant of Record）が自動計算し加算します。",
    alipayHint: "",
    taxExclusiveBadge: "税別（決済時計算）",
    taxFinalBadge: "最終支払額",
  },
  freeCard: {
    badge: "無料 · GPL-3.0-only",
    title: "オープンソース デスクトップ版",
    cadence: "永久無料 · アカウント登録不要",
    description:
      "Gmail・Outlook・iCloud・Yahoo!メール・任意の IMAP に直接接続し、メールデータも認証鍵も最終判断も自分のPCに置いたまま無料で使えます。",
    highlights: [
      "macOS・Windows・Linux 対応のネイティブデスクトップアプリ",
      "Gmail・Outlook・iCloud・Fastmail・Yahoo!メール・その他 IMAP 直接接続",
      "ローカル SQLite + FTS5 オフライン全文検索",
      "AES-256-GCM 暗号化と OS キーチェーン保護",
      "L0 ルール、内蔵ローカル AI（Laya / Qwen via llama-server）、BYOK 対応",
      "承認カードとローカル stdio MCP サーバー",
    ],
    cta: "Tuulik を無料でダウンロード",
  },
  proSection: {
    badge: "任意オプション · ホスト型 AI",
    title: "Tuulik Cloud AI",
    subtitle:
      "スマート分類・多言語要約・対訳翻訳・返信下書きをホスト型ルーティングで提供します。理由は一つだけです。API キーの管理とローカルモデル導入の手間を省くためです。",
    recommendedTag: "お得",
    subscriptionTag: "自動更新サブスクリプション",
    oneTimeTag: "買い切りパス",
    billingCycleLabels: {
      subscription: "自動更新 · いつでも解約可能",
      oneTime: "固定期間 · 自動更新なし",
    },
    savePrefix: "割引",
    perMonthSuffix: "/月",
    planLabels: {
      monthly: "月額プラン",
      yearly: "年額プラン",
      pass_30: "30日間パス",
      pass_90: "90日間パス",
      pass_365: "365日間パス",
    },
    planNotes: {
      monthly: "1か月単位で気軽に始められる自動更新プラン。",
      yearly: "毎日の分類・要約・下書きに最もお得な年額プラン。",
      pass_30: "自動更新なしの30日間ホスト型 AI アクセス。",
      pass_90: "自動更新なしの90日間プラン。",
      pass_365: "月額あたり最安の365日間プラン。",
    },
    cancelAnytimeNote:
      "サブスクリプションは解約するまで自動更新されます。領収書メール内の Paddle Customer Portal または lijunsong2@gmail.com へのご連絡でいつでも解約でき、現在の請求期間終了まで利用できます。",
    noAutoRenewNote:
      "固定期間プランは自動更新されません。期限終了後もローカル機能と BYOK は引き続き利用できます。",
    taxNoteExclusive:
      "表示価格は税別です。適用される VAT / 売上税 / JCT は決済時に Paddle.com が加算します。",
    taxNoteInclusive: "決済画面の金額が最終お支払額です。",
    ctaLabel: "ダウンロードして Tuulik 内で有効化",
    ctaSubnote:
      "Tuulik をインストール → 設定 › AI › Tuulik Cloud から Paddle.com 経由で契約またはコード有効化ができます。",
    deliveryTitle: "有効化の流れ",
    deliverySteps: [
      "macOS・Windows・Linux 版の Tuulik をダウンロードしてインストールします。",
      "アプリ内の「設定 › AI › Tuulik Cloud」を開きます。",
      "Paddle.com の決済画面（決済時に税額計算・請求書発行対応）を完了すると即座に利用を開始できます。",
    ],
  },
  comparison: {
    heading: "無料で残る機能とホスト型 AI が追加する価値",
    featureCol: "機能",
    freeCol: "無料 / OSS（¥0）",
    proCol: "Tuulik Cloud AI",
    rows: [
      {
        feature: "デスクトップ版（macOS / Windows / Linux）",
        freeValue: "含む",
        proValue: "含む",
      },
      {
        feature: "Gmail / Outlook / iCloud / Yahoo!メール / IMAP",
        freeValue: "含む",
        proValue: "含む",
      },
      {
        feature: "ローカル SQLite + FTS5 検索と OS キーチェーン",
        freeValue: "含む",
        proValue: "含む",
      },
      {
        feature: "L0 ルールと確認カードによる承認フロー",
        freeValue: "含む",
        proValue: "含む",
      },
      {
        feature: "内蔵ローカル AI（Laya / Qwen via llama-server）",
        freeValue: "含む",
        proValue: "含む",
      },
      {
        feature: "自分の API キー連携（BYOK）",
        freeValue: "含む",
        proValue: "含む",
      },
      {
        feature: "ローカル stdio MCP サーバー",
        freeValue: "含む",
        proValue: "含む",
      },
      {
        feature: "設定不要のクラウド分類・要約・翻訳・下書き",
        freeValue: "不要（ローカル / BYOK 可）",
        proValue: "マネージド自動ルーティング",
      },
      {
        feature: "モデル運用・API キー管理",
        freeValue: "ユーザー管理",
        proValue: "Tuulik が管理",
      },
      {
        feature: "税務請求書・カスタマーポータル",
        freeValue: "—",
        proValue: "Paddle.com で提供",
      },
    ],
  },
  morBox: {
    eyebrow: "Merchant of Record · 税別表示",
    title: "決済・税額計算・請求書発行は Paddle.com が担当します。",
    body: "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. 表示されている USD・EUR・GBP・JPY・KRW の価格は税別です。適用される VAT / 売上税 / JCT は決済画面で自動計算され加算されます。",
    linksLabel: {
      terms: "利用規約",
      privacy: "プライバシーポリシー",
      refund: "返金ポリシー（14日間）",
      paddleTerms: "Paddle 購入者規約",
    },
  },
  fup: {
    eyebrow: "「無制限 AI」という小さな嘘をつかない",
    title: "わかりやすい3段階の利用状態、超過請求ゼロ",
    body: "ホスト型 AI の推論には実際の計算コストがかかります。裏で静かに速度制限をかける「無制限」表示より、設定画面に3つの状態をそのまま公開する方が誠実だと考えています。",
    zones: [
      {
        label: "NORMAL",
        title: "標準ルーティング",
        detail: "日常的な受信トレイの分類・要約・翻訳・返信下書きに十分な通常枠です。",
      },
      {
        label: "LIGHT MODE",
        title: "軽量モデルへ自動切替",
        detail: "利用が一時的に集中しても、追加料金なしで軽量モデルに切り替えて継続できます。",
      },
      {
        label: "LIMIT REACHED",
        title: "次回サイクルで自動リセット",
        detail:
          "超過請求は一切ありません。リセットまでローカル AI・L0 ルール・BYOK をそのまま利用できます。",
      },
    ],
  },
  faq: {
    eyebrow: "率直な回答",
    title: "お支払い前に確認しておくべき質問",
    items: [
      {
        question: "Tuulik の利用に料金はかかりますか？",
        answer:
          "いいえ。デスクトップアプリ本体、直接 IMAP/SMTP 同期、ローカル全文検索、L0 ルール、内蔵ローカル AI、BYOK、ローカル MCP サーバーは GPL-3.0-only のもと完全無料です。",
      },
      {
        question: "すでに API キーやローカルモデルを持っていますが、買うべきですか？",
        answer:
          "正直に言うと、おそらく不要です。ご自身の API キーやローカルモデルを ¥0 で接続してください。Tuulik Cloud AI はキー管理やモデル導入の手間を省きたい方向けの選択肢です。",
      },
      {
        question: "自動更新サブスクリプションの解約方法は？",
        answer:
          "領収書メールに記載された Paddle Customer Portal のリンク、または lijunsong2@gmail.com へのメールでいつでも解約できます。解約後は次回以降の請求はなく、現在の期間終了まで利用できます。",
      },
      {
        question: "なぜ決済時に税金が加算されるのですか？返金は可能ですか？",
        answer:
          "税率は国や地域によって 0% から 25% まで大きく異なります。表示価格を税別（Tax-exclusive）に統一することで、決済画面で Paddle.com が請求先住所に応じた正確な VAT / 売上税 / JCT を計算し、低税率地域の利用者が高税率地域を負担する歪みを防ぎます。Paddle 経由のご注文は14日間の返金ポリシーの対象です。",
      },
      {
        question: "Tuulik Cloud AI を有効にした場合のプライバシーはどうなりますか？",
        answer:
          "ローカルモードではメールは端末から外へ送信されません。手動で Cloud AI による要約・翻訳・下書きを実行した場合のみ、その処理に必要な最小限のマスク済みコンテキストをゲートウェイおよび上流モデルへ送信します。サーバーにメールを保存することはなく、AI 学習にも一切使用しません。",
      },
    ],
  },
};
