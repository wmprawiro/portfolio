export interface JaProject {
  title: string;
  description: string[];
  problem?: string;
  goals?: string[];
  impact?: string;
  integrations?: string[];
}

export interface JaArticle {
  title: string;
  date: string;
  summary: string;
  content: string;
}

export interface ExperienceItem {
  roleEn: string;
  roleJa: string;
  companyEn: string;
  companyJa: string;
  dateTime: string;
  dateEn: string;
  dateJa: string;
}

export const JA_UI = {
  downloadCv: "<ruby>履歴書<rt>りれきしょ</rt></ruby>",
  email: "メール",
  bio: "<ruby>システム分析<rt>システムぶんせき</rt></ruby>、エンドツーエンドのSDLC、<ruby>拡張性<rt>かくちょうせい</rt></ruby>のあるアーキテクチャを<ruby>専門<rt>せんもん</rt></ruby>とするプロダクトエンジニアです。フィンテック<ruby>分野<rt>ぶんや</rt></ruby>での<ruby>経験<rt>けいけん</rt></ruby>を<ruby>活<rt>い</rt></ruby>かし、<ruby>複雑<rt>ふくざつ</rt></ruby>なビジネス<ruby>要件<rt>ようけん</rt></ruby>を<ruby>整理<rt>せいり</rt></ruby>し、<ruby>堅牢<rt>けんろう</rt></ruby>なシステムへと<ruby>形<rt>かたち</rt></ruby>にします。",
  latestProjects: "<ruby>最新<rt>さいしん</rt></ruby>プロジェクト",
  articles: "<ruby>記事<rt>きじ</rt></ruby>",
  experience: "<ruby>経歴<rt>けいれき</rt></ruby>",
  readMore: "<ruby>詳細<rt>しょうさい</rt></ruby>を<ruby>見<rt>み</rt></ruby>る",
  back: "<ruby>戻<rt>もど</rt></ruby>る",
  description: "<ruby>概要<rt>がいよう</rt></ruby>",
  problem: "<ruby>課題<rt>かだい</rt></ruby>",
  goals: "<ruby>目標<rt>もくひょう</rt></ruby>",
  impact: "<ruby>成果<rt>せいか</rt></ruby>",
  techStack: "<ruby>使用技術<rt>しようぎじゅつ</rt></ruby>",
  integrations: "<ruby>外部<rt>がいぶ</rt></ruby>API<ruby>連携<rt>れんけい</rt></ruby>",
  visitProject: "プロジェクトを<ruby>開<rt>ひら</rt></ruby>く",
  tags: {
    coding: "<ruby>開発<rt>かいはつ</rt></ruby>",
    design: "デザイン",
  } as Record<"coding" | "design", string>,
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    roleEn: "Founder",
    roleJa: "<ruby>創業者<rt>そうぎょうしゃ</rt></ruby>（ファウンダー）",
    companyEn: "Ugame Indonesia",
    companyJa: "Ugame Indonesia",
    dateTime: "2026-03",
    dateEn: "Mar 2026 - Present",
    dateJa: "2026<ruby>年<rt>ねん</rt></ruby>3<ruby>月<rt>がつ</rt></ruby> - <ruby>現在<rt>げんざい</rt></ruby>",
  },
  {
    roleEn: "IT Technical and Operations",
    roleJa: "ITテクニカル＆オペレーション",
    companyEn: "PT Finnet Indonesia (Finpay)",
    companyJa: "PT Finnet Indonesia (Finpay)",
    dateTime: "2025-11",
    dateEn: "Nov 2025 - Present",
    dateJa: "2025<ruby>年<rt>ねん</rt></ruby>11<ruby>月<rt>がつ</rt></ruby> - <ruby>現在<rt>げんざい</rt></ruby>",
  },
  {
    roleEn: "UI/UX Designer",
    roleJa: "UI/UXデザイナー",
    companyEn: "PT Finnet Indonesia (Finpay)",
    companyJa: "PT Finnet Indonesia (Finpay)",
    dateTime: "2025-04/2025-10",
    dateEn: "Apr 2025 - Oct 2025",
    dateJa: "2025<ruby>年<rt>ねん</rt></ruby>4<ruby>月<rt>がつ</rt></ruby> - 2025<ruby>年<rt>ねん</rt></ruby>10<ruby>月<rt>がつ</rt></ruby>",
  },
  {
    roleEn: "Customer Solutions",
    roleJa: "カスタマーソリューションズ",
    companyEn: "PT Finnet Indonesia (Finpay)",
    companyJa: "PT Finnet Indonesia (Finpay)",
    dateTime: "2024-10/2025-03",
    dateEn: "Oct 2024 - Mar 2025",
    dateJa: "2024<ruby>年<rt>ねん</rt></ruby>10<ruby>月<rt>がつ</rt></ruby> - 2025<ruby>年<rt>ねん</rt></ruby>3<ruby>月<rt>がつ</rt></ruby>",
  },
  {
    roleEn: "UI/UX Designer",
    roleJa: "UI/UXデザイナー",
    companyEn: "PT Finnet Indonesia (Finpay)",
    companyJa: "PT Finnet Indonesia (Finpay)",
    dateTime: "2024-01/2024-09",
    dateEn: "Jan 2024 - Sep 2024",
    dateJa: "2024<ruby>年<rt>ねん</rt></ruby>1<ruby>月<rt>がつ</rt></ruby> - 2024<ruby>年<rt>ねん</rt></ruby>9<ruby>月<rt>がつ</rt></ruby>",
  },
];

export const JA_PROJECTS: Record<string, JaProject> = {
  "breach-run": {
    title: "Breach Run",
    description: [
      "Luauで<ruby>開発<rt>かいはつ</rt></ruby>したRoblox<ruby>向<rt>む</rt></ruby>け3Dランナーゲームです。プレイヤーは<ruby>研究所<rt>けんきゅうじょ</rt></ruby>の<ruby>通路<rt>つうろ</rt></ruby>を<ruby>駆<rt>か</rt></ruby>け<ruby>抜<rt>ぬ</rt></ruby>け、<ruby>障害物<rt>しょうがいぶつ</rt></ruby>をよけながらギアや<ruby>妨害<rt>ぼうがい</rt></ruby>アイテムを<ruby>使<rt>つか</rt></ruby>って<ruby>進<rt>すす</rt></ruby>みます。",
      "ソフトウェアエンジニアリングの<ruby>手法<rt>しゅほう</rt></ruby>を<ruby>取<rt>と</rt></ruby>り<ruby>入<rt>い</rt></ruby>れ、CIでの<ruby>厳格<rt>げんかく</rt></ruby>なLuau<ruby>型<rt>かた</rt></ruby>チェック、プロシージャルなキャラクターアニメーション、<ruby>独自<rt>どくじ</rt></ruby>のVFX、スマホ<ruby>画面<rt>がめん</rt></ruby>のセーフエリアに<ruby>対応<rt>たいおう</rt></ruby>したモバイルHUDを<ruby>実装<rt>じっそう</rt></ruby>しました。",
    ],
    problem:
      "<ruby>多<rt>おお</rt></ruby>くのRobloxゲームはスマホ<ruby>画面<rt>がめん</rt></ruby>でUIが<ruby>崩<rt>くず</rt></ruby>れやすく、スクリプトが<ruby>整理<rt>せいり</rt></ruby>されていないと<ruby>機能追加<rt>きのうついか</rt></ruby>が<ruby>難<rt>むずか</rt></ruby>しくなります。",
    goals: [
      "プロシージャルアニメーションと<ruby>演出<rt>えんしゅつ</rt></ruby>で<ruby>爽快<rt>そうかい</rt></ruby>なランナー<ruby>体験<rt>たいけん</rt></ruby>を<ruby>作<rt>つく</rt></ruby>ること。",
      "<ruby>厳格<rt>げんかく</rt></ruby>なLuau<ruby>型<rt>かた</rt></ruby>チェックとCIでコード<ruby>品質<rt>ひんしつ</rt></ruby>を<ruby>保<rt>たも</rt></ruby>つこと。",
      "あらゆるスマートフォン<ruby>画面<rt>がめん</rt></ruby>にきれいに<ruby>収<rt>おさ</rt></ruby>まるHUDを<ruby>設計<rt>せっけい</rt></ruby>すること。",
    ],
    impact:
      "CIでの<ruby>自動<rt>じどう</rt></ruby><ruby>型<rt>かた</rt></ruby>チェック、<ruby>研究所<rt>けんきゅうじょ</rt></ruby>のPBRテクスチャ、17<ruby>種類<rt>しゅるい</rt></ruby>の<ruby>独自<rt>どくじ</rt></ruby>HUDアイコン、モバイル<ruby>最適化<rt>さいてきか</rt></ruby>レイアウトを<ruby>備<rt>そな</rt></ruby>えた<ruby>保守性<rt>ほしゅせい</rt></ruby>の<ruby>高<rt>たか</rt></ruby>いコードベースを<ruby>構築<rt>こうちく</rt></ruby>しました。",
  },
  "cek-casn": {
    title: "Cek CASN",
    description: [
      "インドネシアの2026<ruby>年<rt>ねん</rt></ruby>CASN（<ruby>公務員<rt>こうむいん</rt></ruby><ruby>採用<rt>さいよう</rt></ruby>）の<ruby>求人<rt>きゅうじん</rt></ruby>を<ruby>素早<rt>すばや</rt></ruby>く<ruby>検索<rt>けんさく</rt></ruby>できるWebアプリです。Next.jsとTypeScriptで<ruby>構築<rt>こうちく</rt></ruby>し、<ruby>重<rt>おも</rt></ruby>い<ruby>公式<rt>こうしき</rt></ruby>ポータルを<ruby>使<rt>つか</rt></ruby>わずに<ruby>条件<rt>じょうけん</rt></ruby>を<ruby>絞<rt>しぼ</rt></ruby>り<ruby>込<rt>こ</rt></ruby>めるようにしました。",
      "<ruby>地域<rt>ちいき</rt></ruby>フィルター、わかりやすいラベル、<ruby>専門用語<rt>せんもんようご</rt></ruby>を<ruby>補足<rt>ほそく</rt></ruby>するインフォポップオーバーなど、<ruby>迷<rt>まよ</rt></ruby>わず<ruby>使<rt>つか</rt></ruby>えるUIに<ruby>注力<rt>ちゅうりょく</rt></ruby>しました。",
    ],
    problem:
      "<ruby>公式<rt>こうしき</rt></ruby>の<ruby>採用<rt>さいよう</rt></ruby>ポータルは<ruby>動作<rt>どうさ</rt></ruby>が<ruby>重<rt>おも</rt></ruby>く、<ruby>地域別<rt>ちいきべつ</rt></ruby>の<ruby>絞<rt>しぼ</rt></ruby>り<ruby>込<rt>こ</rt></ruby>みや<ruby>専門用語<rt>せんもんようご</rt></ruby>の<ruby>理解<rt>りかい</rt></ruby>に<ruby>時間<rt>じかん</rt></ruby>がかかります。",
    goals: [
      "2026<ruby>年<rt>ねん</rt></ruby>CASN<ruby>求人<rt>きゅうじん</rt></ruby>データを<ruby>地域別<rt>ちいきべつ</rt></ruby>に<ruby>軽快<rt>けいかい</rt></ruby>に<ruby>検索<rt>けんさく</rt></ruby>できるようにすること。",
      "<ruby>初<rt>はじ</rt></ruby>めて<ruby>応募<rt>おうぼ</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>でもわかりやすいシンプルなUIを<ruby>作<rt>つく</rt></ruby>ること。",
    ],
    impact:
      "<ruby>地域<rt>ちいき</rt></ruby>フィルターと<ruby>補足<rt>ほそく</rt></ruby>ガイドを<ruby>備<rt>そな</rt></ruby>えたオープンソースの<ruby>検索<rt>けんさく</rt></ruby>ツールを<ruby>公開<rt>こうかい</rt></ruby>し、<ruby>求人<rt>きゅうじん</rt></ruby>チェックの<ruby>手間<rt>てま</rt></ruby>を<ruby>大<rt>おお</rt></ruby>きく<ruby>減<rt>へ</rt></ruby>らしました。",
  },
  "ende-digital": {
    title: "Ende Digital",
    description: [
      "B2BソフトウェアハウスEnde Digitalのコーポレートサイトです。FigmaデザインをもとにNext.jsとTailwind CSSで<ruby>構築<rt>こうちく</rt></ruby>し、3Dグラス<ruby>表現<rt>ひょうげん</rt></ruby>とキャンバスアニメーションを<ruby>取<rt>と</rt></ruby>り<ruby>入<rt>い</rt></ruby>れました。",
      "デプロイはDockerとGitHub Actions（ネイティブARMランナー）で<ruby>自動化<rt>じどうか</rt></ruby>し、mainブランチへのプッシュでGHCRへイメージを<ruby>送信<rt>そうしん</rt></ruby>しVPSへ<ruby>自動<rt>じどう</rt></ruby><ruby>反映<rt>はんえい</rt></ruby>されます。",
    ],
    problem:
      "B2B<ruby>顧客<rt>こきゃく</rt></ruby><ruby>向<rt>む</rt></ruby>けの<ruby>信頼感<rt>しんらいかん</rt></ruby>あるWebサイトが<ruby>必要<rt>ひつよう</rt></ruby>でした。またインフラ<ruby>面<rt>めん</rt></ruby>では、QEMUを<ruby>使<rt>つか</rt></ruby>ったDockerビルドが<ruby>遅<rt>おそ</rt></ruby>く、クラッシュが<ruby>頻発<rt>ひんぱつ</rt></ruby>していました。",
    goals: [
      "Figmaデザインを<ruby>忠実<rt>ちゅうじつ</rt></ruby>にレスポンシブなB2Bサイトへ<ruby>実装<rt>じっそう</rt></ruby>すること。",
      "VPSへ<ruby>安定<rt>あんてい</rt></ruby>して<ruby>自動<rt>じどう</rt></ruby>デプロイできるDocker CI/CDを<ruby>構築<rt>こうちく</rt></ruby>すること。",
    ],
    impact:
      "ネイティブARMビルドへの<ruby>移行<rt>いこう</rt></ruby>でビルドクラッシュを<ruby>解消<rt>かいしょう</rt></ruby>し、<ruby>数分<rt>すうふん</rt></ruby>で<ruby>本番<rt>ほんばん</rt></ruby><ruby>更新<rt>こうしん</rt></ruby>できる<ruby>開発<rt>かいはつ</rt></ruby><ruby>環境<rt>かんきょう</rt></ruby>とB2Bサイトを<ruby>実現<rt>じつげん</rt></ruby>しました。",
    integrations: [
      "GitHub Container Registry (GHCR)",
      "GitHub Actions（ubuntu-24.04-armランナー）",
    ],
  },
  acomo: {
    title: "Acomo",
    description: [
      "<ruby>支出<rt>ししゅつ</rt></ruby>・<ruby>収入<rt>しゅうにゅう</rt></ruby><ruby>管理<rt>かんり</rt></ruby>と<ruby>視覚的<rt>しかくてき</rt></ruby>な<ruby>家計<rt>かけい</rt></ruby><ruby>分析<rt>ぶんせき</rt></ruby>が<ruby>手軽<rt>てがる</rt></ruby>にできる<ruby>家計簿<rt>かけいぼ</rt></ruby>PWA（プログレッシブWebアプリ）です。",
      "Next.jsとSupabaseで<ruby>構築<rt>こうちく</rt></ruby>し、<ruby>高速<rt>こうそく</rt></ruby>な<ruby>応答性<rt>おうとうせい</rt></ruby>とスマホでの<ruby>使<rt>つか</rt></ruby>いやすさを<ruby>重視<rt>じゅうし</rt></ruby>しました。Tencent EdgeOne Makersにデプロイし、エッジCDNと<ruby>自動<rt>じどう</rt></ruby>SSLによる<ruby>快適<rt>かいてき</rt></ruby>な<ruby>表示<rt>ひょうじ</rt></ruby><ruby>速度<rt>そくど</rt></ruby>を<ruby>実現<rt>じつげん</rt></ruby>しています。",
    ],
    problem:
      "<ruby>従来<rt>じゅうらい</rt></ruby>の<ruby>家計管理<rt>かけいかんり</rt></ruby>アプリは<ruby>操作<rt>そうさ</rt></ruby>が<ruby>複雑<rt>ふくざつ</rt></ruby>で<ruby>表示<rt>ひょうじ</rt></ruby>も<ruby>重<rt>おも</rt></ruby>く、<ruby>毎日<rt>まいにち</rt></ruby><ruby>続<rt>つづ</rt></ruby>けにくいという<ruby>課題<rt>かだい</rt></ruby>がありました。",
    goals: [
      "<ruby>安全<rt>あんぜん</rt></ruby>で<ruby>軽快<rt>けいかい</rt></ruby>に<ruby>動<rt>うご</rt></ruby>く<ruby>家計管理<rt>かけいかんり</rt></ruby>PWAを<ruby>構築<rt>こうちく</rt></ruby>すること。",
      "<ruby>直感的<rt>ちょっかんてき</rt></ruby>なグラフで<ruby>収支<rt>しゅうし</rt></ruby>をわかりやすく<ruby>可視化<rt>かしか</rt></ruby>すること。",
      "Tencent EdgeOne Makersで<ruby>手間<rt>てま</rt></ruby>のない<ruby>継続的<rt>けいぞくてき</rt></ruby>デプロイと<ruby>高速表示<rt>こうそくひょうじ</rt></ruby>を<ruby>達成<rt>たっせい</rt></ruby>すること。",
    ],
    impact:
      "リアルタイム<ruby>分析<rt>ぶんせき</rt></ruby>と<ruby>瞬時<rt>しゅんじ</rt></ruby>のページ<ruby>読<rt>よ</rt></ruby>み<ruby>込<rt>こ</rt></ruby>みを<ruby>実現<rt>じつげん</rt></ruby>した<ruby>軽量<rt>けいりょう</rt></ruby>な<ruby>家計管理<rt>かけいかんり</rt></ruby>PWAを、ゼロDevOps<ruby>運用<rt>うんよう</rt></ruby>で<ruby>公開<rt>こうかい</rt></ruby>しました。",
    integrations: [
      "Supabase（<ruby>認証<rt>にんしょう</rt></ruby>・データベース）",
      "Tencent EdgeOne Makers（エッジCDN・サーバーレスホスティング）",
    ],
  },
  "ugame-indonesia": {
    title: "Ugame Indonesia",
    description: [
      "インドネシアのゲーマー<ruby>向<rt>む</rt></ruby>けに<ruby>設計<rt>せっけい</rt></ruby>した、<ruby>自動<rt>じどう</rt></ruby>ゲームチャージ＆デジタルバウチャー<ruby>販売<rt>はんばい</rt></ruby>プラットフォームです。<ruby>低遅延<rt>ていちえん</rt></ruby>かつ<ruby>高信頼<rt>こうしんらい</rt></ruby>なリアルタイム<ruby>決済<rt>けっさい</rt></ruby>・<ruby>納品<rt>のうひん</rt></ruby>を<ruby>目指<rt>めざ</rt></ruby>して<ruby>開発<rt>かいはつ</rt></ruby>しました。",
      "アプリ<ruby>本体<rt>ほんたい</rt></ruby>とサーバー<ruby>設定<rt>せってい</rt></ruby>を<ruby>分離<rt>ぶんり</rt></ruby>した<ruby>拡張性<rt>かくちょうせい</rt></ruby>のある<ruby>構成<rt>こうせい</rt></ruby>により、<ruby>複数<rt>ふくすう</rt></ruby>の<ruby>同時<rt>どうじ</rt></ruby><ruby>注文<rt>ちゅうもん</rt></ruby>をボトルネックなく<ruby>安定<rt>あんてい</rt></ruby><ruby>処理<rt>しょり</rt></ruby>します。",
    ],
    problem:
      "<ruby>手動<rt>しゅどう</rt></ruby>や<ruby>不安定<rt>ふあんてい</rt></ruby>なチャージ<ruby>処理<rt>しょり</rt></ruby>は<ruby>購入<rt>こうにゅう</rt></ruby><ruby>離脱<rt>りだつ</rt></ruby>の<ruby>原因<rt>げんいん</rt></ruby>になります。<ruby>人手<rt>ひとで</rt></ruby>を<ruby>介<rt>かい</rt></ruby>さず<ruby>同時<rt>どうじ</rt></ruby><ruby>取引<rt>とりひき</rt></ruby>を<ruby>安全<rt>あんぜん</rt></ruby>にさばける<ruby>基盤<rt>きばん</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>でした。",
    goals: [
      "<ruby>手動<rt>しゅどう</rt></ruby><ruby>介入<rt>かいにゅう</rt></ruby>ゼロで<ruby>動作<rt>どうさ</rt></ruby>する<ruby>完全自動<rt>かんぜんじどう</rt></ruby>デジタル<ruby>商品<rt>しょうひん</rt></ruby><ruby>販売<rt>はんばい</rt></ruby>基盤を<ruby>構築<rt>こうちく</rt></ruby>すること。",
      "<ruby>注文<rt>ちゅうもん</rt></ruby><ruby>処理<rt>しょり</rt></ruby>のミスを<ruby>最小限<rt>さいしょうげん</rt></ruby>に<ruby>抑<rt>おさ</rt></ruby>えること。",
      "<ruby>決済手段<rt>けっさいしゅだん</rt></ruby>の<ruby>拡充<rt>かくじゅう</rt></ruby>と<ruby>柔軟<rt>じゅうなん</rt></ruby>な<ruby>割引<rt>わりびき</rt></ruby>クーポンに<ruby>対応<rt>たいおう</rt></ruby>すること。",
    ],
    impact:
      "<ruby>手動<rt>しゅどう</rt></ruby><ruby>作業<rt>さぎょう</rt></ruby>なしで<ruby>高速<rt>こうそく</rt></ruby><ruby>決済<rt>けっさい</rt></ruby>・<ruby>即時<rt>そくじ</rt></ruby><ruby>納品<rt>のうひん</rt></ruby>ができる<ruby>本番<rt>ほんばん</rt></ruby>サービスを<ruby>構築<rt>こうちく</rt></ruby>し、<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>自動<rt>じどう</rt></ruby><ruby>運用<rt>うんよう</rt></ruby>を<ruby>実現<rt>じつげん</rt></ruby>しました。",
    integrations: [
      "Digiflazz API（デジタル<ruby>商品<rt>しょうひん</rt></ruby><ruby>自動<rt>じどう</rt></ruby><ruby>納品<rt>のうひん</rt></ruby>）",
      "VCGamers API（マルチリージョン<ruby>商品<rt>しょうひん</rt></ruby><ruby>連携<rt>れんけい</rt></ruby>）",
      "Duitku API（<ruby>自動<rt>じどう</rt></ruby><ruby>決済<rt>けっさい</rt></ruby>ゲートウェイ）",
    ],
  },
  "astrapay-chatpay": {
    title: "ASTRAPAY CHATPAY（AstraPayハッカソン2026 トップ10）",
    description: [
      "SNS<ruby>販売<rt>はんばい</rt></ruby>とスムーズな<ruby>決済<rt>けっさい</rt></ruby>をつなぐ<ruby>会話型<rt>かいわがた</rt></ruby>コマースのソリューションです。WhatsAppのチャット<ruby>画面<rt>がめん</rt></ruby><ruby>内<rt>ない</rt></ruby>でAstraPayの<ruby>決済<rt>けっさい</rt></ruby>リンクを<ruby>即時<rt>そくじ</rt></ruby><ruby>発行<rt>はっこう</rt></ruby>できます。",
      "AstraPay Hackathon 2026でトップ10ファイナリストに<ruby>選出<rt>せんしゅつ</rt></ruby>され、チャットアプリから<ruby>離<rt>はな</rt></ruby>れずに<ruby>請求<rt>せいきゅう</rt></ruby>から<ruby>支払<rt>しはら</rt></ruby>いまで<ruby>完結<rt>かんけつ</rt></ruby>するプロトタイプを<ruby>実装<rt>じっそう</rt></ruby>しました。",
    ],
    problem:
      "SNS<ruby>経由<rt>けいゆ</rt></ruby>の<ruby>購入者<rt>こうにゅうしゃ</rt></ruby>は<ruby>決済<rt>けっさい</rt></ruby>のためにWhatsAppを<ruby>離<rt>はな</rt></ruby>れる<ruby>必要<rt>ひつよう</rt></ruby>があり、<ruby>購入率<rt>こうにゅうりつ</rt></ruby>の<ruby>低下<rt>ていか</rt></ruby>やセキュリティ<ruby>面<rt>めん</rt></ruby>の<ruby>不安<rt>ふあん</rt></ruby>が<ruby>課題<rt>かだい</rt></ruby>でした。",
    goals: [
      "WhatsAppとAstraPayを<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>連携<rt>れんけい</rt></ruby>し、<ruby>売<rt>う</rt></ruby>り<ruby>手<rt>て</rt></ruby>と<ruby>買<rt>か</rt></ruby>い<ruby>手<rt>て</rt></ruby>の<ruby>決済<rt>けっさい</rt></ruby>の<ruby>手間<rt>てま</rt></ruby>を<ruby>大幅<rt>おおはば</rt></ruby>に<ruby>減<rt>へ</rt></ruby>らすこと。",
    ],
    impact:
      "AstraPay Hackathon 2026でトップ10ファイナリストを<ruby>獲得<rt>かくとく</rt></ruby>。チャット<ruby>内<rt>ない</rt></ruby>で<ruby>完結<rt>かんけつ</rt></ruby>する<ruby>決済<rt>けっさい</rt></ruby>フローにより<ruby>購入<rt>こうにゅう</rt></ruby>のハードルを<ruby>下<rt>さ</rt></ruby>げました。",
    integrations: [
      "AstraPay API（<ruby>決済<rt>けっさい</rt></ruby>リンク<ruby>生成<rt>せいせい</rt></ruby>）",
      "WhatsApp Business API",
    ],
  },
  "fee-management-system": {
    title: "Fee Management System（<ruby>手数料<rt>てすうりょう</rt></ruby><ruby>管理<rt>かんり</rt></ruby>システム）",
    description: [
      "PT Finnet Indonesia<ruby>向<rt>む</rt></ruby>けに<ruby>設計<rt>せっけい</rt></ruby>した、<ruby>複雑<rt>ふくざつ</rt></ruby>なB2B<ruby>取引<rt>とりひき</rt></ruby><ruby>手数料<rt>てすうりょう</rt></ruby>を<ruby>設定<rt>せってい</rt></ruby>・<ruby>管理<rt>かんり</rt></ruby>するための<ruby>社内<rt>しゃない</rt></ruby>エンタープライズダッシュボードです。",
    ],
    problem:
      "<ruby>以前<rt>いぜん</rt></ruby>はパートナー<ruby>手数料<rt>てすうりょう</rt></ruby>の<ruby>変更<rt>へんこう</rt></ruby>のたびにデータベースを<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>操作<rt>そうさ</rt></ruby>する<ruby>必要<rt>ひつよう</rt></ruby>があり、<ruby>入力<rt>にゅうりょく</rt></ruby>ミスやセキュリティリスクが<ruby>高<rt>たか</rt></ruby>い<ruby>状態<rt>じょうたい</rt></ruby>でした。",
    goals: [
      "データベースを<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>保<rt>たも</rt></ruby>ちながら<ruby>手数料<rt>てすうりょう</rt></ruby>を<ruby>設定<rt>せってい</rt></ruby>できる<ruby>直感的<rt>ちょっかんてき</rt></ruby>なUIを<ruby>設計<rt>せっけい</rt></ruby>すること。",
      "PM・ビジネス<ruby>部門<rt>ぶもん</rt></ruby>・エンジニアの<ruby>認識<rt>にんしき</rt></ruby>のズレを<ruby>解消<rt>かいしょう</rt></ruby>すること。",
    ],
    impact:
      "<ruby>業務<rt>ぎょうむ</rt></ruby><ruby>担当者<rt>たんとうしゃ</rt></ruby>がDBへ<ruby>直接<rt>ちょくせつ</rt></ruby>アクセスする<ruby>必要<rt>ひつよう</rt></ruby>をなくし、<ruby>要件<rt>ようけん</rt></ruby>を<ruby>明確<rt>めいかく</rt></ruby>なUI/UXフローに<ruby>落<rt>お</rt></ruby>とし<ruby>込<rt>こ</rt></ruby>むことでチーム<ruby>間<rt>かん</rt></ruby>の<ruby>連携<rt>れんけい</rt></ruby>を<ruby>改善<rt>かいぜん</rt></ruby>しました。",
  },
};

export const JA_ARTICLES: Record<string, JaArticle> = {
  "ugame-updates-reliability-catalog-freebies": {
    title: "Ugame.idの<ruby>最新<rt>さいしん</rt></ruby>アップデート：<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>注文処理<rt>ちゅうもんしょり</rt></ruby>・マルチリージョン・<ruby>無料<rt>むりょう</rt></ruby>ゲーム<ruby>情報<rt>じょうほう</rt></ruby>",
    date: "2026<ruby>年<rt>ねん</rt></ruby>12<ruby>月<rt>がつ</rt></ruby>17<ruby>日<rt>にち</rt></ruby>",
    summary: "<ruby>二重注文<rt>にじゅうちゅうもん</rt></ruby>や<ruby>誤返金<rt>ごへんきん</rt></ruby>を<ruby>防<rt>ふせ</rt></ruby>ぐ<ruby>仕組み<rt>しくみ</rt></ruby>から、<ruby>無料<rt>むりょう</rt></ruby>ゲームページとマルチリージョン<ruby>対応<rt>たいおう</rt></ruby>まで、Ugame.idの<ruby>主要<rt>しゅよう</rt></ruby>アップデートをまとめました。",
    content: `
<p><strong>Ugame.id</strong>のようなゲームチャージサイトを<ruby>本番<rt>ほんばん</rt></ruby><ruby>運用<rt>うんよう</rt></ruby>していると、<ruby>公開後<rt>こうかいご</rt></ruby>からが<ruby>本当<rt>ほんとう</rt></ruby>のスタートだと<ruby>実感<rt>じっかん</rt></ruby>します。この<ruby>数<rt>すう</rt></ruby>か月で、より<ruby>速<rt>はや</rt></ruby>く、<ruby>決済<rt>けっさい</rt></ruby>が<ruby>安全<rt>あんぜん</rt></ruby>で、<ruby>探<rt>さが</rt></ruby>しやすいサービスにするため10<ruby>件以上<rt>けんいじょう</rt></ruby>のアップデートを<ruby>実施<rt>じっし</rt></ruby>しました。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">1. <ruby>注文<rt>ちゅうもん</rt></ruby>・リトライ・<ruby>自動<rt>じどう</rt></ruby><ruby>返金<rt>へんきん</rt></ruby>の<ruby>安全化<rt>あんぜんか</rt></ruby></h3>
<p>チャージシステムではAPIのタイムアウトがそのまま<ruby>金銭的<rt>きんせんてき</rt></ruby>な<ruby>損失<rt>そんしつ</rt></ruby>につながります。サプライヤーAPIが<ruby>遅<rt>おそ</rt></ruby>いときにそのまま<code>POST /order</code>を<ruby>再送<rt>さいそう</rt></ruby>すると、<ruby>同<rt>おな</rt></ruby>じ<ruby>注文<rt>ちゅうもん</rt></ruby>を2<ruby>回<rt>かい</rt></ruby><ruby>支払<rt>しはら</rt></ruby>ってしまう<ruby>危険<rt>きけん</rt></ruby>があります。</p>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>リトライ<ruby>前<rt>まえ</rt></ruby>のステータス<ruby>確認<rt>かくにん</rt></ruby>：</strong><ruby>再送<rt>さいそう</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>必<rt>かなら</rt></ruby>ず<code>queryStatus</code>を<ruby>呼<rt>よ</rt></ruby>び、<ruby>本当<rt>ほんとう</rt></ruby>に<ruby>失敗<rt>しっぱい</rt></ruby>または<ruby>未登録<rt>みとうろく</rt></ruby>の<ruby>場合<rt>ばあい</rt></ruby>のみリトライします。</li>
  <li><strong><ruby>自動<rt>じどう</rt></ruby><ruby>返金<rt>へんきん</rt></ruby><ruby>前<rt>まえ</rt></ruby>の<ruby>最終<rt>さいしゅう</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>：</strong>cronが<ruby>返金<rt>へんきん</rt></ruby>を<ruby>実行<rt>じっこう</rt></ruby>する<ruby>直前<rt>ちょくぜん</rt></ruby>に<ruby>再度<rt>さいど</rt></ruby>サプライヤーを<ruby>確認<rt>かくにん</rt></ruby>し、<ruby>成功<rt>せいこう</rt></ruby><ruby>済<rt>ず</rt></ruby>みの<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>誤<rt>あやま</rt></ruby>って<ruby>返金<rt>へんきん</rt></ruby>しないようにしました。</li>
  <li><strong>バウチャーコード<ruby>欠落<rt>けつらく</rt></ruby>への<ruby>対策<rt>たいさく</rt></ruby>：</strong>Webhookにシリアル<ruby>番号<rt>ばんごう</rt></ruby>（SN）が<ruby>含<rt>ふく</rt></ruby>まれない<ruby>場合<rt>ばあい</rt></ruby>は、Order Status APIから<ruby>即時<rt>そくじ</rt></ruby><ruby>取得<rt>しゅとく</rt></ruby>してから<ruby>購入者<rt>こうにゅうしゃ</rt></ruby>に<ruby>通知<rt>つうち</rt></ruby>します。</li>
</ul>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">2. マルチリージョン<ruby>商品<rt>しょうひん</rt></ruby>タブ</h3>
<p>Digiflazzに<ruby>加<rt>くわ</rt></ruby>えてVCGamersを<ruby>導入<rt>どうにゅう</rt></ruby>したことで、グローバル<ruby>版<rt>ばん</rt></ruby>とローカル<ruby>版<rt>ばん</rt></ruby>の<ruby>重複<rt>じゅうふく</rt></ruby>が<ruby>発生<rt>はっせい</rt></ruby>していました。<ruby>現在<rt>げんざい</rt></ruby>は<ruby>同<rt>おな</rt></ruby>じゲームカード<ruby>内<rt>ない</rt></ruby>にリージョンタブをまとめ、シンプルに<ruby>選<rt>えら</rt></ruby>べるように<ruby>整理<rt>せいり</rt></ruby>しています。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">3. <ruby>無料<rt>むりょう</rt></ruby>ゲームページ（/free）の<ruby>公開<rt>こうかい</rt></ruby></h3>
<p>チャージ<ruby>以外<rt>いがい</rt></ruby>でもサイトを<ruby>訪<rt>おとず</rt></ruby>れてもらえるよう、<ruby>無料<rt>むりょう</rt></ruby>ゲームやセールをまとめた<strong>Freebiesページ（<code>/free</code>）</strong>とメール<ruby>通知<rt>つうち</rt></ruby><ruby>登録<rt>とうろく</rt></ruby>を<ruby>追加<rt>ついか</rt></ruby>しました。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">4. フロントエンド<ruby>刷新<rt>さっしん</rt></ruby>・セキュリティ・SEO</h3>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>Tailwind v4<ruby>移行<rt>いこう</rt></ruby>：</strong>CSSを<ruby>統合<rt>とうごう</rt></ruby>し、<ruby>不要<rt>ふよう</rt></ruby>なコードを<ruby>削除<rt>さくじょ</rt></ruby>しました。</li>
  <li><strong>セキュリティ<ruby>強化<rt>きょうか</rt></ruby>：</strong>バックエンド<ruby>全体<rt>ぜんたい</rt></ruby>の<ruby>監査<rt>かんさ</rt></ruby>と<ruby>修正<rt>しゅうせい</rt></ruby>を<ruby>実施<rt>じっし</rt></ruby>しました。</li>
  <li><strong>SEO<ruby>改善<rt>かいぜん</rt></ruby>：</strong>Search Consoleの<ruby>重複<rt>じゅうふく</rt></ruby>ページ<ruby>対策<rt>たいさく</rt></ruby>としてcanonicalタグを<ruby>修正<rt>しゅうせい</rt></ruby>しました。</li>
</ul>

<p class="mt-8 pt-8 border-t border-neutral-900">プロダクト<ruby>開発<rt>かいはつ</rt></ruby>は<ruby>地道<rt>じみち</rt></ruby>な<ruby>改善<rt>かいぜん</rt></ruby>の<ruby>積<rt>つ</rt></ruby>み<ruby>重<rt>かさ</rt></ruby>ねです。ここで<ruby>紹介<rt>しょうかい</rt></ruby>した<ruby>修正<rt>しゅうせい</rt></ruby>はすべて、<ruby>実際<rt>じっさい</rt></ruby>の<ruby>注文<rt>ちゅうもん</rt></ruby>とユーザーの<ruby>声<rt>こえ</rt></ruby>から<ruby>生<rt>う</rt></ruby>まれました。</p>
    `,
  },
  "building-roblox-game-like-software-engineer": {
    title: "ソフトウェアエンジニアの<ruby>手法<rt>しゅほう</rt></ruby>でRobloxゲームを<ruby>作<rt>つく</rt></ruby>る",
    date: "2026<ruby>年<rt>ねん</rt></ruby>12<ruby>月<rt>がつ</rt></ruby>16<ruby>日<rt>にち</rt></ruby>",
    summary: "<ruby>厳格<rt>げんかく</rt></ruby>な<ruby>型<rt>かた</rt></ruby>チェック、GitHub CI、モバイルUI<ruby>設計<rt>せっけい</rt></ruby>をRoblox 3Dランナーゲーム「Breach Run」の<ruby>開発<rt>かいはつ</rt></ruby>に<ruby>導入<rt>どうにゅう</rt></ruby>した<ruby>記録<rt>きろく</rt></ruby>です。",
    content: `
<p><ruby>普段<rt>ふだん</rt></ruby>はWebやフィンテックの<ruby>開発<rt>かいはつ</rt></ruby>が<ruby>中心<rt>ちゅうしん</rt></ruby>ですが、<ruby>新<rt>あたら</rt></ruby>しい<ruby>挑戦<rt>ちょうせん</rt></ruby>としてLuauで3D Robloxランナーゲーム<strong>Breach Run</strong>の<ruby>開発<rt>かいはつ</rt></ruby>を<ruby>始<rt>はじ</rt></ruby>めました。</p>
<p>ゲーム<ruby>開発<rt>かいはつ</rt></ruby>でも<ruby>通常<rt>つうじょう</rt></ruby>のソフトウェア<ruby>開発<rt>かいはつ</rt></ruby>と<ruby>同<rt>おな</rt></ruby>じ<ruby>規律<rt>きりつ</rt></ruby>を<ruby>取<rt>と</rt></ruby>り<ruby>入<rt>い</rt></ruby>れたことで、<ruby>多<rt>おお</rt></ruby>くのバグを<ruby>未然<rt>みぜん</rt></ruby>に<ruby>防<rt>ふせ</rt></ruby>げました。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">1. Luauの<ruby>厳格<rt>げんかく</rt></ruby><ruby>型<rt>かた</rt></ruby>チェックとCI</h3>
<p><ruby>移動<rt>いどう</rt></ruby>・アイテム・UIを<ruby>増<rt>ふ</rt></ruby>やすとスクリプトはすぐ<ruby>複雑<rt>ふくざつ</rt></ruby>になります。Luau New Type Solverの<ruby>厳格<rt>げんかく</rt></ruby><ruby>型<rt>かた</rt></ruby>チェックを<ruby>有効<rt>ゆうこう</rt></ruby>にし、GitHub Actionsでプッシュごとに<ruby>自動<rt>じどう</rt></ruby><ruby>検証<rt>けんしょう</rt></ruby>するようにしました。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">2. モバイルセーフエリアへの<ruby>対応<rt>たいおう</rt></ruby></h3>
<p>Robloxプレイヤーの<ruby>多<rt>おお</rt></ruby>くはスマートフォンで<ruby>遊<rt>あそ</rt></ruby>びます。<ruby>画面<rt>がめん</rt></ruby>ノッチでボタンが<ruby>切<rt>き</rt></ruby>れないよう、<ruby>次<rt>つぎ</rt></ruby>の<ruby>設計<rt>せっけい</rt></ruby>を<ruby>徹底<rt>てってい</rt></ruby>しました。</p>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li>ローディング<ruby>画面<rt>がめん</rt></ruby>やVFXには<code>ScreenInsets.None</code>を<ruby>使<rt>つか</rt></ruby>い<ruby>全画面<rt>ぜんがめん</rt></ruby><ruby>表示<rt>ひょうじ</rt></ruby>にする。</li>
  <li>HUDボタンはRoblox<ruby>標準<rt>ひょうじゅん</rt></ruby>の<code>DeviceSafeInsets</code>に<ruby>揃<rt>そろ</rt></ruby>えて<ruby>押<rt>お</rt></ruby>しやすくする。</li>
  <li><ruby>小<rt>ちい</rt></ruby>さい<ruby>画面<rt>がめん</rt></ruby>でも<ruby>視認性<rt>しにんせい</rt></ruby>の<ruby>高<rt>たか</rt></ruby>いシンプルなアイコンに<ruby>統一<rt>とういつ</rt></ruby>する。</li>
</ul>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">3. <ruby>手触<rt>てざわ</rt></ruby>り（ゲームフィール）の<ruby>磨<rt>みが</rt></ruby>き<ruby>込<rt>こ</rt></ruby>み</h3>
<p>スライドやジャンプのプロシージャルアニメーション、<ruby>着地<rt>ちゃくち</rt></ruby>の<ruby>砂埃<rt>すなぼこり</rt></ruby>、スピードライン、セクターごとの<ruby>加速<rt>かそく</rt></ruby>など、<ruby>操作<rt>そうさ</rt></ruby>が<ruby>気持<rt>きも</rt></ruby>ちよくなる<ruby>細部<rt>さいぶ</rt></ruby>を<ruby>調整<rt>ちょうせい</rt></ruby>しました。</p>

<p class="mt-8 pt-8 border-t border-neutral-900">バージョン<ruby>管理<rt>かんり</rt></ruby>・<ruby>型<rt>かた</rt></ruby>チェック・UIルールといった<ruby>基本<rt>きほん</rt></ruby>は、ゲーム<ruby>開発<rt>かいはつ</rt></ruby>でも<ruby>大<rt>おお</rt></ruby>きな<ruby>武器<rt>ぶき</rt></ruby>になります。</p>
    `,
  },
  "fixing-docker-builds-arm-vps": {
    title: "ARM VPS<ruby>向<rt>む</rt></ruby>けDockerビルドのクラッシュを<ruby>解消<rt>かいしょう</rt></ruby>した<ruby>方法<rt>ほうほう</rt></ruby>",
    date: "2026<ruby>年<rt>ねん</rt></ruby>12<ruby>月<rt>がつ</rt></ruby>12<ruby>日<rt>にち</rt></ruby>",
    summary: "Debian BookwormとネイティブARMランナーへの<ruby>移行<rt>いこう</rt></ruby>で、QEMUのillegal instructionエラーを<ruby>解消<rt>かいしょう</rt></ruby>した<ruby>手順<rt>てじゅん</rt></ruby>を<ruby>紹介<rt>しょうかい</rt></ruby>します。",
    content: `
<p>ARMサーバーはコスパが<ruby>良<rt>よ</rt></ruby>く<ruby>高速<rt>こうそく</rt></ruby>ですが、x86のGitHub ActionsランナーからQEMUでARM<ruby>向<rt>む</rt></ruby>けDockerイメージをビルドすると、<code>illegal instruction</code>でクラッシュすることがあります。</p>
<p><strong>ende.digital</strong>のCI/CD<ruby>構築<rt>こうちく</rt></ruby>で<ruby>直面<rt>ちょくめん</rt></ruby>したこの<ruby>問題<rt>もんだい</rt></ruby>を、<ruby>次<rt>つぎ</rt></ruby>の3ステップで<ruby>解決<rt>かいけつ</rt></ruby>しました。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">1. AlpineからBookworm Slimへ<ruby>変更<rt>へんこう</rt></ruby></h3>
<p><code>node:20-alpine</code>は<ruby>軽量<rt>けいりょう</rt></ruby>ですが、musl libcとの<ruby>相性<rt>あいしょう</rt></ruby>でNext.jsコンパイラがQEMU<ruby>上<rt>じょう</rt></ruby>で<ruby>落<rt>お</rt></ruby>ちやすいです。<code>node:20-bookworm-slim</code>に<ruby>変<rt>か</rt></ruby>えたところ、クラッシュはすぐに<ruby>解消<rt>かいしょう</rt></ruby>しました。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">2. GitHub ActionsのネイティブARMランナーを<ruby>使用<rt>しよう</rt></ruby></h3>
<p>ワークフローを<code>ubuntu-24.04-arm</code>に<ruby>切<rt>き</rt></ruby>り<ruby>替<rt>か</rt></ruby>えキャッシュを<ruby>有効化<rt>ゆうこうか</rt></ruby>することで、QEMUエミュレーションを<ruby>完全<rt>かんぜん</rt></ruby>に<ruby>廃止<rt>はいし</rt></ruby>でき、ビルド<ruby>時間<rt>じかん</rt></ruby>も<ruby>大幅<rt>おおはば</rt></ruby>に<ruby>短縮<rt>たんしゅく</rt></ruby>しました。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">3. GHCRへプッシュしてVPSからプル</h3>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li>GitHub ActionsでARM64イメージをビルド。</li>
  <li><ruby>完成<rt>かんせい</rt></ruby>したイメージをGHCRへプッシュ。</li>
  <li>VPSにSSHし、<code>docker login</code>のあと<code>docker compose</code>で<ruby>再起動<rt>さいきどう</rt></ruby>。</li>
</ul>

<p class="mt-8 pt-8 border-t border-neutral-900">ARM VPSにデプロイするなら、QEMUを<ruby>避<rt>さ</rt></ruby>けてネイティブARMランナーとDebian slimイメージを<ruby>選<rt>えら</rt></ruby>ぶのが<ruby>一番<rt>いちばん</rt></ruby>の<ruby>近道<rt>ちかみち</rt></ruby>です。</p>
    `,
  },
  "it-works-on-my-machine": {
    title: "ローカルでは<ruby>動<rt>うご</rt></ruby>くのに：EdgeOne Makersでの<ruby>簡単<rt>かんたん</rt></ruby>デプロイ<ruby>体験<rt>たいけん</rt></ruby>",
    date: "2026<ruby>年<rt>ねん</rt></ruby>9<ruby>月<rt>がつ</rt></ruby>16<ruby>日<rt>にち</rt></ruby>",
    summary: "<code>localhost</code>では<ruby>完璧<rt>かんぺき</rt></ruby>なのに<ruby>本番<rt>ほんばん</rt></ruby><ruby>公開<rt>こうかい</rt></ruby>が<ruby>大変<rt>たいへん</rt></ruby>なデプロイ<ruby>作業<rt>さぎょう</rt></ruby>を、Tencent EdgeOne Makersで<ruby>効率化<rt>こうりつか</rt></ruby>した<ruby>体験談<rt>たいけんだん</rt></ruby>です。",
    content: `
<p>Web<ruby>開発者<rt>かいはつしゃ</rt></ruby>なら<ruby>誰<rt>だれ</rt></ruby>でも、<ruby>手元<rt>てもと</rt></ruby>の<code>localhost</code>では<ruby>完璧<rt>かんぺき</rt></ruby>に<ruby>動<rt>うご</rt></ruby>くのに<ruby>本番<rt>ほんばん</rt></ruby>デプロイで<ruby>苦労<rt>くろう</rt></ruby>した<ruby>経験<rt>けいけん</rt></ruby>があるはずです。</p>
<p><ruby>以前<rt>いぜん</rt></ruby>はサーバーの<ruby>契約<rt>けいやく</rt></ruby>やLinux<ruby>設定<rt>せってい</rt></ruby>、SSL<ruby>証明書<rt>しょうめいしょ</rt></ruby>の<ruby>導入<rt>どうにゅう</rt></ruby>に<ruby>何時間<rt>なんじかん</rt></ruby>もかかりましたが、<ruby>現在<rt>げんざい</rt></ruby>はTencent EdgeOne Makersのようなプラットフォームで<ruby>数分<rt>すうふん</rt></ruby>で<ruby>公開<rt>こうかい</rt></ruby>できます。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">UgameからAcomoまでの<ruby>実体験<rt>じったいけん</rt></ruby></h3>
<p><ruby>以前<rt>いぜん</rt></ruby>から<a href="https://ugame.id" target="_blank" rel="noopener noreferrer" class="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors">ugame.id</a>でTencent VPSを<ruby>利用<rt>りよう</rt></ruby>していたため、<ruby>新<rt>あたら</rt></ruby>しい<ruby>家計管理<rt>かけいかんり</rt></ruby>PWAの<strong>Acomo</strong>ではEdgeOne Makersを<ruby>試<rt>ため</rt></ruby>しました。</p>
<p>GitHubリポジトリを<ruby>連携<rt>れんけい</rt></ruby>するだけでNext.jsを<ruby>自動<rt>じどう</rt></ruby><ruby>認識<rt>にんしき</rt></ruby>し、<ruby>数分<rt>すうふん</rt></ruby>でHTTPS<ruby>対応<rt>たいおう</rt></ruby>の<ruby>本番<rt>ほんばん</rt></ruby>URL（<a href="https://acomo.edgeone.dev" target="_blank" rel="noopener noreferrer" class="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors">acomo.edgeone.dev</a>）が<ruby>公開<rt>こうかい</rt></ruby>されました。<ruby>以降<rt>いこう</rt></ruby>はgit pushだけで<ruby>自動<rt>じどう</rt></ruby><ruby>更新<rt>こうしん</rt></ruby>されます。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">4ステップの<ruby>公開<rt>こうかい</rt></ruby><ruby>手順<rt>てじゅん</rt></ruby></h3>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>GitHubへプッシュ：</strong>アプリをリポジトリにアップロードします。</li>
  <li><strong>アカウント<ruby>作成<rt>さくせい</rt></ruby>：</strong>EdgeOne Makersで「Deploy a new site」を<ruby>選択<rt>せんたく</rt></ruby>します。</li>
  <li><strong>GitHub<ruby>連携<rt>れんけい</rt></ruby>：</strong>リポジトリへのアクセスを<ruby>許可<rt>きょか</rt></ruby>します。</li>
  <li><strong>デプロイ：</strong>リポジトリを<ruby>選<rt>えら</rt></ruby>ぶだけで<ruby>自動<rt>じどう</rt></ruby>ビルド＆<ruby>公開<rt>こうかい</rt></ruby>が<ruby>完了<rt>かんりょう</rt></ruby>します。</li>
</ul>

<p class="mt-8 pt-8 border-t border-neutral-900"><ruby>複雑<rt>ふくざつ</rt></ruby>なシステムにはVPS、モダンなWebアプリにはEdgeOne Makersと<ruby>使<rt>つか</rt></ruby>い<ruby>分<rt>わ</rt></ruby>けることで、インフラの<ruby>悩<rt>なや</rt></ruby>みを<ruby>減<rt>へ</rt></ruby>らし<ruby>開発<rt>かいはつ</rt></ruby>に<ruby>集中<rt>しゅうちゅう</rt></ruby>できます。</p>
    `,
  },
  "vibe-coding-antigravity": {
    title: "バイブコーディング：AntigravityでUgame.idを<ruby>構築<rt>こうちく</rt></ruby>した<ruby>手法<rt>しゅほう</rt></ruby>",
    date: "2026<ruby>年<rt>ねん</rt></ruby>8<ruby>月<rt>がつ</rt></ruby>28<ruby>日<rt>にち</rt></ruby>",
    summary: "AntigravityとMarkdown PRD・Graphifyを<ruby>組<rt>く</rt></ruby>み<ruby>合<rt>あ</rt></ruby>わせ、AIのハルシネーションを<ruby>防<rt>ふせ</rt></ruby>ぎながら<ruby>本番<rt>ほんばん</rt></ruby>サービスを<ruby>構築<rt>こうちく</rt></ruby>した<ruby>実践<rt>じっせん</rt></ruby><ruby>手法<rt>しゅほう</rt></ruby>です。",
    content: `
<p><strong>Ugame Indonesia</strong>をAntigravityとGeminiで<ruby>構築<rt>こうちく</rt></ruby>した<ruby>際<rt>さい</rt></ruby>、その<ruby>開発<rt>かいはつ</rt></ruby>スピードは<ruby>圧倒的<rt>あっとうてき</rt></ruby>でした。しかし<ruby>闇雲<rt>やみくも</rt></ruby>にプロンプトを<ruby>投<rt>な</rt></ruby>げるだけではAIが<ruby>誤<rt>あやま</rt></ruby>ったロジックを<ruby>作<rt>つく</rt></ruby>ってしまいます。<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>進<rt>すす</rt></ruby>めるために<ruby>使<rt>つか</rt></ruby>った4つの<ruby>原則<rt>げんそく</rt></ruby>を<ruby>共有<rt>きょうゆう</rt></ruby>します。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">1. Markdown PRDを<ruby>唯一<rt>ゆいいつ</rt></ruby>の<ruby>仕様書<rt>しようしょ</rt></ruby>にする</h3>
<p>Duitku<ruby>決済<rt>けっさい</rt></ruby>、Digiflazz<ruby>障害時<rt>しょうがいじ</rt></ruby>の<ruby>挙動<rt>きょどう</rt></ruby>、<ruby>割引<rt>わりびき</rt></ruby><ruby>計算<rt>けいさん</rt></ruby>などをすべてMarkdown（<code>.md</code>）に<ruby>明文化<rt>めいぶんか</rt></ruby>し、AIが<ruby>従<rt>したが</rt></ruby>う<ruby>基準<rt>きじゅん</rt></ruby>としました。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">2. Graphifyでコンテキスト<ruby>欠落<rt>けつらく</rt></ruby>を<ruby>防<rt>ふせ</rt></ruby>ぐ</h3>
<p>プロジェクトが<ruby>大<rt>おお</rt></ruby>きくなるとAIはファイル<ruby>間<rt>かん</rt></ruby>の<ruby>依存関係<rt>いぞんかんけい</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れがちです。Graphifyでコードベースを<ruby>知識<rt>ちしき</rt></ruby>グラフ化し、DB<ruby>変更<rt>へんこう</rt></ruby>の<ruby>影響範囲<rt>えいきょうはんい</rt></ruby>を<ruby>正確<rt>せいかく</rt></ruby>に<ruby>把握<rt>はあく</rt></ruby>できるようにしました。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">3. <ruby>制約<rt>せいやく</rt></ruby>の<ruby>明確<rt>めいかく</rt></ruby>なプロンプト</h3>
<p>「Webhookを<ruby>作<rt>つく</rt></ruby>って」ではなく、「PRDの<ruby>仕様<rt>しよう</rt></ruby>どおりに<ruby>実装<rt>じっそう</rt></ruby>し、<ruby>新<rt>あたら</rt></ruby>しいDBカラムは<ruby>増<rt>ふ</rt></ruby>やさず<ruby>署名検証<rt>しょめいけんしょう</rt></ruby>を<ruby>必<rt>かなら</rt></ruby>ず<ruby>行<rt>おこな</rt></ruby>うこと」のように<ruby>制約<rt>せいやく</rt></ruby>を<ruby>与<rt>あた</rt></ruby>えることで<ruby>推測<rt>すいそく</rt></ruby>を<ruby>防<rt>ふせ</rt></ruby>ぎます。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">4. モジュール<ruby>単位<rt>たんい</rt></ruby>での<ruby>実行<rt>じっこう</rt></ruby></h3>
<p><ruby>境界<rt>きょうかい</rt></ruby>が<ruby>明確<rt>めいかく</rt></ruby>になったことで、<ruby>管理画面<rt>かんりがめん</rt></ruby>・<ruby>価格同期<rt>かかくどうき</rt></ruby>cron・クーポン＆メール<ruby>通知<rt>つうち</rt></ruby>まで<ruby>既存<rt>きそん</rt></ruby>ロジックを<ruby>壊<rt>こわ</rt></ruby>さず<ruby>高速<rt>こうそく</rt></ruby>に<ruby>実装<rt>じっそう</rt></ruby>できました。</p>

<p class="mt-8 pt-8 border-t border-neutral-900"><ruby>本質的<rt>ほんしつてき</rt></ruby>なバイブコーディングとは、<ruby>自分<rt>じぶん</rt></ruby>の<ruby>役割<rt>やくわり</rt></ruby>をタイピストからシステムアーキテクトへ<ruby>移<rt>うつ</rt></ruby>すことです。</p>
    `,
  },
  "9router-guide": {
    title: "9Router：1つのエンドポイントで60<ruby>以上<rt>いじょう</rt></ruby>のAIプロバイダーへ<ruby>自動<rt>じどう</rt></ruby><ruby>切替<rt>きりかえ</rt></ruby>",
    date: "2026<ruby>年<rt>ねん</rt></ruby>8<ruby>月<rt>がつ</rt></ruby>28<ruby>日<rt>にち</rt></ruby>",
    summary: "Claude Code・Codex・Gemini CLIを60<ruby>以上<rt>いじょう</rt></ruby>のAIプロバイダーに<ruby>接続<rt>せつぞく</rt></ruby>し、<ruby>枠<rt>わく</rt></ruby><ruby>切<rt>ぎ</rt></ruby>れを<ruby>自動<rt>じどう</rt></ruby>フォールバックする<ruby>無料<rt>むりょう</rt></ruby>ルーター9Routerのガイドです。",
    content: `
<p><strong>Claude Code</strong>や<strong>Codex</strong>、<strong>Cursor</strong>を<ruby>併用<rt>へいよう</rt></ruby>していると、<ruby>作業途中<rt>さぎょうとちゅう</rt></ruby>で<ruby>利用枠<rt>りようわく</rt></ruby>が<ruby>切<rt>き</rt></ruby>れてキーの<ruby>切<rt>き</rt></ruby>り<ruby>替<rt>か</rt></ruby>えに<ruby>時間<rt>じかん</rt></ruby>を<ruby>取<rt>と</rt></ruby>られがちです。</p>
<p><strong>9Router</strong>は、ローカルの<code>localhost:20128</code>に1つのOpenAI<ruby>互換<rt>ごかん</rt></ruby>エンドポイントを<ruby>用意<rt>ようい</rt></ruby>し、60<ruby>以上<rt>いじょう</rt></ruby>のプロバイダーへ<ruby>自動<rt>じどう</rt></ruby>フォールバックしてくれる<ruby>無料<rt>むりょう</rt></ruby>オープンソースのゲートウェイです。</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">3<ruby>段階<rt>だんかい</rt></ruby>のフォールバック<ruby>構成<rt>こうせい</rt></ruby></h3>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>Tier 1（サブスク）：</strong>Claude Code、Codex、GitHub Copilot、Gemini CLIなどを<ruby>優先<rt>ゆうせん</rt></ruby><ruby>利用<rt>りよう</rt></ruby>。</li>
  <li><strong>Tier 2（<ruby>低価格<rt>ていかかく</rt></ruby>API）：</strong><ruby>枠<rt>わく</rt></ruby>が<ruby>切<rt>き</rt></ruby>れたらGLM・MiniMax・Kimiなどへ<ruby>自動<rt>じどう</rt></ruby><ruby>切替<rt>きりかえ</rt></ruby>。</li>
  <li><strong>Tier 3（<ruby>無料<rt>むりょう</rt></ruby><ruby>枠<rt>わく</rt></ruby>）：</strong>さらに<ruby>切<rt>き</rt></ruby>れた<ruby>場合<rt>ばあい</rt></ruby>はQwen・OpenRouter<ruby>無料<rt>むりょう</rt></ruby><ruby>枠<rt>わく</rt></ruby>・Gemini<ruby>無料<rt>むりょう</rt></ruby><ruby>枠<rt>わく</rt></ruby>などへフォールバック。</li>
</ul>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">インストール</h3>
<pre class="bg-neutral-900 border border-neutral-800 rounded p-4 text-xs font-mono text-neutral-300 mt-2 mb-4 overflow-x-auto">npm install -g 9router
9router</pre>
<p><ruby>起動<rt>きどう</rt></ruby>すると<code>localhost:20128</code>のダッシュボードが<ruby>開<rt>ひら</rt></ruby>き、OAuthやAPIキーで<ruby>簡単<rt>かんたん</rt></ruby>に<ruby>接続<rt>せつぞく</rt></ruby>できます。<ruby>詳細<rt>しょうさい</rt></ruby>は<a href="https://9router.com" target="_blank" rel="noopener noreferrer" class="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors">9router.com</a>で<ruby>確認<rt>かくにん</rt></ruby>できます。</p>
    `,
  },
};
