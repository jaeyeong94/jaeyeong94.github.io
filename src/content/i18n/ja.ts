import type { Dictionary } from './ko';

const dict: Dictionary = {
  meta: {
    brandName: 'Ted Ryu',
    title: 'Ted Ryu — バックエンドエンジニア',
    siteName: 'Ted Ryu · ポートフォリオ',
    description:
      'FLFIでフィンテックプラットフォームのテックリードを務めたバックエンドエンジニア。SaaSとAIオーケストレーションのバックエンドを作ってきました。',
  },
  nav: {
    about: '紹介',
    manifesto: '進め方',
    experience: '経歴',
    projects: 'プロジェクト',
    skills: 'スキル',
    writing: '記事',
    contact: 'お問い合わせ',
  },
  common: {
    present: '現在',
    years: '年',
    months: 'ヶ月',
    showOlder: '過去の経歴を表示',
    hideOlder: '閉じる',
    readMore: '続きを読む',
    theme: 'テーマ',
    themeLight: 'ライト',
    themeDark: 'ダーク',
    themeSystem: 'システム',
    skipToContent: '本文へスキップ',
    openMenu: 'メニューを開く',
    closeMenu: 'メニューを閉じる',
    primaryNavigation: 'メインナビゲーション',
    mobileNavigation: 'モバイルナビゲーション',
    notFoundTitle: 'ページが見つかりません',
    notFoundDescription: '指定されたページは存在しないか、移動されました。',
    backHome: 'ホームへ戻る',
    revealEmail: 'メールアドレスを表示',
    printPage: '印刷 / PDF',
    commandPaletteOpen: 'セクション検索を開く',
    commandPaletteTitle: 'セクションへ移動',
    commandPaletteSearch: 'セクションを検索...',
    commandPaletteEmpty: '一致するセクションがありません',
    commandPaletteHeading: 'ナビゲート',
  },
  employment: {
    fulltime: '正社員',
    freelance: 'フリーランス',
    contract: '契約',
  },
  hero: {
    name: 'Ted Ryu',
    altName: 'ユ・ジェヨン',
    role: 'FLFIでフィンテックプラットフォームのテックリードを務めたバックエンドエンジニア',
    tagline: 'SaaSとAIオーケストレーションのバックエンドを作ってきました。',
    ctaProjects: '主な仕事を見る',
    ctaContact: 'お問い合わせ',
    availability: {
      open: 'フリーランス契約可 · 正社員オープン',
      limited: '限定案件のみ',
      closed: '新規のお問い合わせは受付停止中',
    },
    availabilityBadge: {
      open: '受付中',
      limited: '限定',
      closed: '停止',
    },
  },
  about: {
    sectionTitle: '紹介',
    eyebrow: 'About',
    impact:
      '大きな構想を語るより先に、人が実際に使えてチームが運用し続けられるプロダクトを形にする仕事を長くしてきました。フィンテック、ブロックチェーン、SaaS、AIを行き来してきましたが、繰り返してきたのは複雑さを減らし、試作から本番までの距離を短くすることです。',
    philosophyTitle: '仕事に向き合う姿勢',
    philosophy1:
      '履歴書には数字が残りますが、私がより重視するのは、その数字を支える構造です。慌てずにロールバックできるデプロイ基盤、障害時にも崩れない決済・精算フロー、判断が必要な場面で人に余地を残す運用画面を丁寧に作ってきました。',
    philosophy2:
      'LinkedInや履歴書には役割と成果が残り、GitHubや文章には考え方が残ると思っています。だから公開するコードや文書でも、何を作ったかだけでなく、なぜその構造にしたのかが伝わる状態を目指しています。新しい道具は早く取り入れますが、責務の境界と観測可能性にはより厳しく向き合います。',
    philosophy3:
      '最近はLLMやエージェントをプロダクトやバックオフィスのワークフローに繋ぐことが増えました。ただ、自動化そのものを美化はしません。システムが安全に繰り返せることと、人が最終判断すべきことをはっきり分ける方を好みます。速く作ることより、速く作っても長く運用できる状態を残すことを大切にしています。',
  },
  manifesto: {
    sectionTitle: 'AIとの進め方',
    eyebrow: 'Approach',
    thesis:
      'AIでスピードは上げる一方、構造設計・ガードレール・最終検証は人が担うべきだと考えています。',
    mindsetTitle: 'Principles',
    actionsTitle: 'In practice',
    mindset: [
      {
        key: 'structure',
        title: 'まず構造を設計する',
        note:
          'エージェントや自動化では、プロンプト調整より先にアーキテクチャ、ガードレール、監査可能性を整えます。',
      },
      {
        key: 'verify',
        title: 'ドメイン知識で検証する',
        note:
          '理解している領域ほど、依頼の精度もレビューの速度も上げられると考えています。',
      },
    ],
    actions: [
      '反復作業や運用上のボトルネックを、自動化できるワークフローに置き換えます。',
      '小さくプロトタイプを作り、指標とユーザーフィードバックで次を決めます。',
      '新しい道具は素早く取り入れますが、本番品質の基準はより厳しく見ます。',
    ],
  },
  experience: {
    sectionTitle: '経歴',
    eyebrow: 'Experience',
    timelineLabel: 'キャリアタイムライン',
    items: {
      masblue: {
        company: 'Masblue (masblue.studio)',
        summary: '保険バックオフィスをエージェント・オーケストレーションへ再構成',
        bullets: [
          '米国保険会社のバックオフィス業務をLLMエージェントに分解しオーケストレーションするバックエンドを設計。各ステップにドメインのガードレール、Human-in-the-Loopチェックポイント、監査ログを組み込み、自動化と規制対応を同時に満たす。',
          'LLMエージェント呼び出し全過程(入力・出力・中間状態・コスト・レイテンシ)を構造化イベントとして保存し、OpenTelemetryで追跡。失敗ケースの監査・再現・ロールバックを可能にし、規制要件に対応。',
        ],
      },
      onto: {
        company: '株式会社オント (Ontoh Vision)',
        summary: 'オンサイト推論とR2アップロードをつなぐ映像基盤を設計',
        bullets: [
          'CCTV(RTSP) → オンサイトGPU AI推論 → Cloudflare R2アップロードのエンドツーエンドパイプラインを設計。',
          'カメラノードはシークレット認証のみで横スケール。',
        ],
      },
      rootstone: {
        company: 'Rootstone',
        summary: 'トレーディングレポートと裁定エンジンを運用',
        bullets: [
          'B2Bトレーディング成果レポートシステムを設計・運用。',
          'Electron + Node.js + PostgreSQL + Redis + WebSocketベースで暗号資産アービトラージ / マーケットメイキングエンジンを構築。',
        ],
      },
      dio: {
        company: 'DIO フリーランスプラットフォーム',
        summary: '複数の0→1サービスで決済・精算・LLMフローを実装',
        bullets: [
          '(Woo-Yeon-Hee) 位置ベースのマッチングアプリのマッチング・チェックアウト・自動精算ロジックをステートマシン + イベントソーシングでモデリング。',
          '(Linker) Toss PGとカカオAlimTalkをOutboxパターンで結合し決済–通知の整合性を確保。',
          '(Momentir) LLMベースの顧客ノート要約 + スケジュール自動抽出パイプラインを設計。構造化結果をエージェント承認UIで提供しCRM漏れを最小化。',
          '(Hidden Gem) PostGIS + Redisベースの位置・カテゴリフィード・バックエンドを設計。',
        ],
      },
      dssolve: {
        company: 'DS Solve',
        summary: '設定主導で拡張できるRandibotマルチテナント基盤を構築',
        bullets: [
          'RandibotバックエンドMVPを開発 — RCMS / K-StartupスクレイピングETL + マルチテナント(tenancyId = workspaceId)アーキテクチャで新規機関のオンボーディングを設定変更のみで完了可能に。',
        ],
      },
      miso: {
        company: 'Miso Inc.',
        summary: 'レガシー移行を含むCognito認証基盤を構築',
        bullets: [
          'AWS Cognitoベースの認証システムを構築。CX CRMにOTP認証フローを導入。',
        ],
      },
      flfi: {
        company: 'FLFI',
        summary: 'フィンテック基盤のバックエンドと配備体制をチームで再設計',
        bullets: [
          'バックエンドTech Lead — NestJSバックエンド、Vue 3フロントエンド、AWSインフラをドメイン境界に沿って再設計。スプリント速度とデプロイ頻度の向上を主導し、コードレビュー文化を定着。',
          'EKS + Karpenter + ArgoCD + Helmで無停止Blue-Greenパイプラインを構築。',
          'Lambda@Edge + CloudFront画像CDNを設計。',
          'ethers.jsベースのBlockchain DAppを一貫して構築 — MetaMaskログイン、トランザクション署名、トークン残高照会。',
          'OKX Broker APIベースで暗号資産デリバティブ取引所を構築。',
        ],
      },
      aligo: {
        company: 'ALIGO',
        summary: '業務メッセージAPIと送信キュー基盤を運用',
        bullets: [
          'Vanilla PHP 7ベースの業務メッセージ送信API・サーバーを開発・運用。顧客別キュー分割と加重ラウンドロビンで公平性を改善、リトライは指数バックオフで分離キュー処理。',
          'カカオAlimTalk・FriendTalk Open APIをプロダクト化。共通テンプレート・承認ステータスの統合ダッシュボードにより、外部ベンダーの連携工数とCX運用負担を削減。',
        ],
      },
      'studio-bloom': {
        company: 'Studio Bloom',
        summary: 'P2P貸付プロダクトとフィンテック精算フローを開発',
        bullets: [
          'WordpressプラグインベースのP2P貸付ソリューションを開発、Paygate Seyfert Fintech API(仮想口座・投資・返済・ステータス)と連携。',
        ],
      },
      ninefive: {
        company: 'Ninefive',
        summary: 'プロモーション演出とアクセシビリティ品質を両立',
        bullets: [
          'プロダクトプロモーションページのインタラクションを実装し、KWAH基準のWebアクセシビリティチェックリストを併走。',
        ],
      },
      '4depth': {
        company: '4depth',
        summary: '公共サイトのパブリッシングとアクセシビリティ対応を担当',
        bullets: [
          '官公庁 · 自治体向けサイトのパブリッシング、WCAGアクセシビリティ対応、レスポンシブWeb実装。',
        ],
      },
    },
  },
  projects: {
    sectionTitle: 'プロジェクト',
    eyebrow: 'Selected Work',
    description: '公開中のプロダクトと、クローズ/社内向けの主要業務をまとめて。',
    viewSite: 'サイトを開く',
    viewCaseStudy: '詳細を見る',
    backToProjects: 'プロジェクトへ戻る',
    publicGroup: '公開プロダクト',
    publicGroupDesc: 'フリーランス契約で手がけたサービス',
    internalGroup: '非公開・終了案件',
    status: {
      live: '稼働中',
      discontinued: 'サービス終了',
      internal: '非公開',
    },
    items: {
      randibot: {
        title: 'Randibot',
        desc:
          'RCMS · K-Startup研究費管理SaaS。国策事業の予算執行データを自動収集・変換・保存するETLパイプラインとマルチテナントバックエンド。',
      },
      momentir: {
        title: 'Momentir',
        desc:
          '保険エージェント向けAI CRM。LLMで顧客ノートを要約しスケジュールを自動登録、運用工数を削減。',
      },
      nursevillage: {
        title: 'Nursevillage',
        desc:
          '看護師向けiOS/Androidコミュニティアプリ — 位置ベースのソーシャルフィードとコレクション統計ダッシュボード。',
      },
      'flfi-exchange': {
        title: 'FLFI デリバティブ取引所',
        desc:
          'OKX Broker APIベースの暗号資産デリバティブ取引所 — 配信・約定・ポジション管理。',
      },
      'flfi-lending': {
        title: 'FLFI フィンテックプラットフォーム',
        desc:
          'NestJS + Vue 3 + EKSによる一貫アーキテクチャ、Blue-Greenデプロイ、画像CDN、Web3 DApp。',
      },
      'ontoh-vision': {
        title: 'Ontoh Vision',
        desc: 'CCTV(RTSP)→ オンサイトAIイベント検知 → Cloudflare R2保存のワークフロー。',
      },
      'rootstone-trading': {
        title: 'Rootstone Trading',
        desc:
          'Electronデスクトップベースの暗号資産アービトラージ/マーケットメイキングポートフォリオシステム。',
      },
    },
  },
  skills: {
    sectionTitle: 'スキル',
    eyebrow: 'Craft',
    description:
      '「シグネチャスタック」と、必要に応じて選択する補助ツールに分けて整理。',
    signaturesTitle: 'シグネチャスタック',
    othersTitle: 'よく使うその他のツール',
    signatures: [
      {
        key: 'backend-ts',
        title: 'Node.js · NestJS · TypeScript',
        note: 'SaaS / フィンテックのバックエンド主力。REST・イベント駆動・マルチテナント。',
      },
      {
        key: 'cloud',
        title: 'AWS · Kubernetes',
        note: 'EKS + Karpenter + ArgoCDで無停止デプロイ。',
      },
      {
        key: 'data',
        title: 'PostgreSQL · Redis',
        note: 'スキーマ設計・インデックス・キャッシュ・キューで読み書きパスを分離。',
      },
      {
        key: 'ai',
        title: 'LLM · RAG',
        note: 'OpenAI API + LangChainでRAG/Agentワークフローを構築。',
      },
      {
        key: 'blockchain',
        title: 'web3.js · Solidity · Ethers.js',
        note: 'DAppフロントとオンチェーンイベント連携、MetaMaskログインと署名。',
      },
    ],
    others: {
      backend: 'Express · Python (FastAPI) · Go · Spring Boot · PHP',
      frontend: 'React · Next.js · Vue.js · Nuxt · Svelte · React Native · Flutter',
      data: 'MySQL · MongoDB · Elasticsearch · InfluxDB · Pinecone',
      infra: 'Docker · GitHub Actions · Nginx · Terraform · RabbitMQ',
    },
    othersLabels: {
      backend: 'Backend',
      frontend: 'Frontend',
      data: 'Data',
      infra: 'Infra',
    },
  },
  writing: {
    sectionTitle: '記事',
    eyebrow: 'Writing',
    backToList: '記事一覧',
    writtenInKorean: 'この記事は韓国語で書かれています。',
    items: {
      'this-site': {
        title: 'このサイトを作った話',
        summary: 'Next.js · 4言語i18n · GitHub Pagesで作った履歴書サイトの設計振り返り。',
        date: '2026-04',
      },
      'multi-tenant-saas': {
        title: '0→1マルチテナントSaaS設計ノート',
        summary:
          'tenancyId = workspaceIdパターン、Postgres RLSの検討、Stripe購読連携まで。',
        date: '2026-05',
      },
      'agent-orchestration': {
        title: 'LLMエージェント・オーケストレーション:HIL・監査・ロールバック',
        summary:
          '保険ドメインをLLMエージェントに分解する過程で得た、可観測性と失敗設計のパターン。',
        date: '2026-06',
      },
      'blue-green': {
        title: '無停止Blue-Green',
        summary:
          'EKS + Karpenter + ArgoCD + Helmの組み合わせでの段階的デプロイと回帰安全網の設計。',
        date: '2026-07',
      },
    },
  },
  reading: {
    sectionTitle: 'Reading & Tools',
    eyebrow: 'Reading · Tools',
    booksTitle: '読んでいる本',
    toolsTitle: '日常ツール',
  },
  interests: {
    sectionTitle: '関心領域',
    eyebrow: 'Interests',
    items: {
      infra: {
        title: 'インフラの安定性',
        desc: 'SDLC · CI/CD · 無停止デプロイ · 可観測性。',
      },
      ai: {
        title: 'AI / LLM応用',
        desc: 'RAGパイプライン、Vector DB、Agentワークフロー設計。',
      },
      blockchain: {
        title: 'ブロックチェーン',
        desc: 'DApp · スマートコントラクト · Web3フロントエンド。',
      },
      network: {
        title: 'ネットワーク・セキュリティ',
        desc: 'WebSocket · RTSPリアルタイム通信、認証/認可設計。',
      },
    },
  },
  contact: {
    sectionTitle: 'お問い合わせ',
    eyebrow: 'Contact',
    headline: '次のプロジェクトを、一緒に作りましょう。',
    cta: '新しい機会やコラボレーションを歓迎します。下記のいずれかでお気軽にご連絡ください。',
    locationLabel: '所在地',
    locationValue: 'ソウル, 韓国',
    emailLabel: 'メール',
    freelanceLabel: 'フリーランス紹介',
    freelanceValue: 'heyted.dev',
    githubLabel: 'GitHub',
    githubValue: 'github.com/jaeyeong94',
    linkedinLabel: 'LinkedIn',
    linkedinValue: 'linkedin.com/in/jae-yeong-you',
    testimonials: '推薦状・リファレンスはご要望に応じてご提供します。',
  },
  footer: {
    credit: 'Ted Ryu · Jaeyeong You',
  },
};

export default dict;
