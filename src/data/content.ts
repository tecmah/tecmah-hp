// 株式会社TECMAH - 統一コンテンツ管理ファイル
// すべてのページで使用する文字列・データを一元管理

export interface CompanyInfo {
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  established: number;
  representative: string;
  address: {
    postal: string;
    prefecture: string;
    city: string;
    address: string;
    building: string;
    full: string;
  };
  contact: {
    /** 会社サイトには電話番号を掲載しない方針のため任意 */
    phone?: string;
    email: string;
    website: string;
  };
}

export interface ServiceInfo {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  href: string;
  icon: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  industry: string;
  description: string;
  result: {
    metric: string;
    value: string;
    description: string;
  };
  icon: string;
}

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string[];
}

// 業績ハイライト（決算期ごとの主要指標）
export interface IRHighlight {
  label: string;
  value: string;
  unit?: string;
  note?: string;
}

// 事業セグメント別の状況
export interface IRSegment {
  name: string;
  description: string;
  fy1Status: string;
}

// リスク要因と対策
export interface IRRisk {
  risk: string;
  detail: string;
  mitigation: string;
}

export interface IRDocument {
  id: string;
  title: string;
  date: string;
  type: "お知らせ" | "プレスリリース" | "法定公告" | "参考資料";
  summary?: string;
  period?: string;
  pdfUrl?: string;
  htmlUrl?: string;
}

export interface IRFAQ {
  question: string;
  answer: string;
}

// 免責事項
export interface IRDisclaimer {
  title: string;
  items: string[];
}

// 会社情報リンク
export interface IRCompanyLink {
  title: string;
  description: string;
  href: string;
  icon: string;
}

// 会社基本情報
export const company: CompanyInfo = {
  name: "株式会社TECMAH",
  nameEn: "TECMAH Inc.",
  tagline: "生成AI導入PM・FDE・AI駆動開発",
  description: "生成AI（LLM・RAG・AIエージェント）の導入を、企画・PMから実装・本番運用まで一人称で推進します。札幌からフルリモートで全国の企業を支援。",
  established: 2025,
  representative: "松浦 賢孝",
  address: {
    postal: "060-0062",
    prefecture: "北海道",
    city: "札幌市中央区",
    address: "南二条西5丁目31-1",
    building: "RMBld.701",
    full: "〒060-0062 北海道札幌市中央区南二条西5丁目31-1 RMBld.701"
  },
  contact: {
    email: "info@tecmah.com",
    website: "https://www.tecmah.com"
  }
};

// サービス情報
export const services: ServiceInfo[] = [
  {
    id: "ai-data",
    title: "生成AI導入・実装支援（FDE）",
    subtitle: "PoCで終わらせず、本番で使われるところまで",
    description: "LLM・RAG・AIエージェントの導入を、要件定義から実装・データ移行・本番運用まで自ら手を動かして推進します。",
    features: [
      "LLM・RAG・AIエージェントの導入企画と実装",
      "PoCから本番移行・運用まで一貫対応",
      "評価設計・品質ゲート・セキュリティ",
      "現場への定着・活用支援"
    ],
    href: "/services/ai-data",
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>`
  },
  {
    id: "product-management",
    title: "AI導入PM・PMO / AI駆動開発の導入",
    subtitle: "AIプロジェクトを、技術がわかるPMが前に進める",
    description: "AI導入プロジェクトのPM/PMOとしてQCDSを管理し、Claude Code等を使ったAI駆動開発の開発プロセスをチームに導入します。",
    features: [
      "AI導入プロジェクトのPM/PMO（QCDS管理）",
      "要件定義・ステークホルダー調整",
      "AI駆動開発（Claude Code等）のプロセス導入",
      "リモートチーム・オフショア体制の運営"
    ],
    href: "/services/product-management",
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>`
  },
  {
    id: "dx-consulting",
    title: "データ活用・新規事業支援",
    subtitle: "データとAIで、次の一手を決める",
    description: "KPI設計・データ活用から、生成AIを使った新規事業の検証・事業計画まで、意思決定に直結する形で支援します。",
    features: [
      "KPI体系の設計・データ活用",
      "業務プロセスの可視化・改善",
      "生成AIを使った新規事業の検証",
      "事業計画・段階的ロードマップ策定"
    ],
    href: "/services/dx-consulting",
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`
  }
];

// サービスごとの成果の数字（各サービスページと /llms-full.txt で使う）。値は代表が案件の実績から算出したもの。
export interface ServiceOutcome {
  metric: string;
  value: string;
  label: string;
}

export const serviceOutcomes: Record<string, ServiceOutcome[]> = {
  "ai-data": [
    { metric: "PoC成功率", value: "92%", label: "検証プロジェクト" },
    { metric: "導入期間", value: "3ヶ月〜", label: "本番運用まで" },
    { metric: "ROI改善", value: "200%+", label: "平均投資回収率" },
    { metric: "本番データ移行", value: "91万件", label: "国家プロジェクト（GENIAC）で完遂" },
    { metric: "検索処理", value: "約18倍", label: "表記ゆれの取りこぼしを解消し高速化" },
    { metric: "クラウド費用", value: "月4.2万円減", label: "夜間・週末の自動停止設計" }
  ],
  "product-management": [
    { metric: "生産性向上", value: "40%+", label: "開発チーム" },
    { metric: "支援実績", value: "15社+", label: "スタートアップ〜大手" },
    { metric: "自走化達成", value: "6ヶ月", label: "平均期間" },
    { metric: "QCDS管理", value: "7名", label: "国家プロジェクトのTech PM（全体11名）" },
    { metric: "チーム統括", value: "最大20名", label: "基幹システム開発" },
    { metric: "フルリモート", value: "2020年〜", label: "リモートでのプロジェクト推進" }
  ],
  "dx-consulting": [
    { metric: "事業計画策定", value: "20件+", label: "支援実績" },
    { metric: "収益化達成率", value: "85%", label: "PoC→本番" },
    { metric: "ROI改善", value: "150%+", label: "平均実績" },
    { metric: "経営支援サービスの再設計", value: "11ヶ月", label: "中小企業向け・PM/業務コンサル" },
    { metric: "人材データ活用", value: "9ヶ月", label: "Lead PM/データアナリスト" },
    { metric: "ドメイン経験", value: "8領域", label: "教育・人材・不動産・保険・ヘルスケアほか" }
  ],
};

// 実績事例
export const caseStudies: CaseStudy[] = [
  {
    id: "education-saas",
    title: "教育SaaS企業",
    subtitle: "生成AIアダプティブ学習システム",
    industry: "教育",
    description: "生成AIと学習者データを活用したアダプティブ学習機能構築",
    result: {
      metric: "学習継続率",
      value: "+18%",
      description: "個別最適化により大幅改善"
    },
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>`
  },
  {
    id: "manufacturing-audio",
    title: "製造業",
    subtitle: "音声解析による異常検知システム",
    industry: "製造業",
    description: "音声認識・感情解析モデルで異常検知を自動化",
    result: {
      metric: "判定時間",
      value: "50%短縮",
      description: "平均4時間→2時間に短縮"
    },
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>`
  },
  {
    id: "retail-ai",
    title: "小売×生成AI",
    subtitle: "RAG構成インタラクティブミラー",
    industry: "小売業",
    description: "Azure OpenAIとRAG構成を活用したインタラクティブミラー",
    result: {
      metric: "パイロット導入",
      value: "3ヶ月",
      description: "迅速なプロトタイプ→導入"
    },
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>`
  },
  {
    id: "ai-startup",
    title: "AIスタートアップ",
    subtitle: "新規事業の事業性検証・投資判断支援",
    industry: "IT・AI",
    description: "市場調査・PoC開発・KPI設計で事業性検証を支援",
    result: {
      metric: "投資判断材料",
      value: "100%整備",
      description: "VCとの協議資料完成"
    },
    icon: `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`
  }
];

// 会社の強み・特徴
export const features = [
  {
    id: "practical-approach",
    title: "PMが実装まで担う",
    description: "要件を決める人と作る人を分けません。PMとしてQCDSを管理しながら、データ移行やRAG実装も自ら行います。",
    icon: `<svg class="w-10 h-10 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`
  },
  {
    id: "data-driven",
    title: "データドリブンな意思決定",
    description: "KPI設計、ダッシュボード構築、分析オペレーションの定着まで伴走し、継続的に学習する組織をつくります。",
    icon: `<svg class="w-10 h-10 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>`
  },
  {
    id: "partnership",
    title: "伴走型コンサルティング",
    description: "短期の成果創出から内製化支援まで、プロジェクトに最適なチーム構成で伴走。北海道から全国までリモート・オンサイト対応。",
    icon: `<svg class="w-10 h-10 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>`
  }
];

// ページメタ情報
export const pageMeta: Record<string, PageMeta> = {
  home: {
    title: "株式会社TECMAH | 生成AI導入PM・FDE・AI駆動開発",
    description: "株式会社TECMAHは、生成AI（LLM・RAG・AIエージェント）の導入を、PMとして企画から実装・本番運用まで推進します。AI導入PM/PMO、FDE、AI駆動開発の導入支援。札幌からフルリモートで全国対応。",
    keywords: ["生成AI", "AI導入", "PM", "PMO", "FDE", "AI駆動開発", "RAG", "AIエージェント", "Claude Code", "AX"]
  },
  services: {
    title: "サービス一覧 | 株式会社TECMAH - AI・データ活用支援",
    description: "TECMAHの3つのサービス：生成AI導入・実装支援（FDE）、AI導入PM・PMO / AI駆動開発の導入、データ活用・新規事業支援。",
    keywords: ["サービス", "AI導入", "プロダクトマネジメント", "DXコンサルティング"]
  },
  about: {
    title: "会社概要 | 株式会社TECMAH - AI・データ活用とPdM支援",
    description: "株式会社TECMAHの会社概要。企業理念、事業内容、会社情報、沿革に加え、代表取締役 松浦賢孝の経歴をご紹介。AI時代の伴走パートナーとして、企業のデジタル変革を専門的に支援しています。",
    keywords: ["会社概要", "企業情報", "代表者", "松浦賢孝", "代表者プロフィール", "経歴"]
  },
  "case-studies": {
    title: "導入事例・成功事例 | 株式会社TECMAH - AI・データ活用支援実績",
    description: "TECMAHの支援実績をご紹介。教育SaaS、製造業、小売業、AIスタートアップなど、様々な業界でのAI・データ活用、プロダクトマネジメント支援の成功事例。",
    keywords: ["導入事例", "成功事例", "実績", "AI導入", "データ活用事例"]
  },
  contact: {
    title: "お問い合わせ・コンサルティング予約 | 株式会社TECMAH",
    description: "株式会社TECMAHへのお問い合わせ・コンサルティングのお申し込み。60分の専門コンサルティングで課題を整理し最適な解決策をご提案。AI・データ活用、プロダクトマネジメント支援のご相談はお気軽に。",
    keywords: ["お問い合わせ", "コンサルティング", "相談予約", "コンタクト"]
  },
  ir: {
    title: "投資家向け情報（IR） | 株式会社TECMAH",
    description: "株式会社TECMAHの投資家向け情報（業績ハイライト・事業の状況・成長戦略・リスク要因・お知らせ）を掲載しています。会社法に基づく法定公告は電子公告ページに掲載しています。未上場企業のため、決算短信・有価証券報告書等の上場企業向け開示資料は作成していません。",
    keywords: ["IR", "投資家向け情報", "業績", "会社情報"]
  },
  "ir-plan": {
    title: "経営計画（第2期〜第6期） | 株式会社TECMAH",
    description: "株式会社TECMAHの経営計画（2026年7月〜2031年6月）。経営理念・経営方針・5年の位置づけ・事業・重要指標（KPI）・第2期の見通しを掲載しています。",
    keywords: ["経営計画", "中期経営計画", "経営方針", "KPI", "IR"]
  },
  koukoku: {
    title: "電子公告 | 株式会社TECMAH",
    description: "株式会社TECMAHの電子公告ページ。会社法第440条に基づく決算公告（貸借対照表）など、当社の法定公告を掲載しています。",
    keywords: ["電子公告", "法定公告", "決算公告", "貸借対照表", "会社法"]
  },
  "kessan-2025": {
    title: "第1期 半期報告（参考資料） | 株式会社TECMAH",
    description: "株式会社TECMAHの第1期（2025年7月〜12月）の期中開示。参考資料として貸借対照表を掲載しています。法定の決算公告ではありません。",
    keywords: ["半期報告", "貸借対照表", "参考資料", "第1期"]
  },
  "kessan-fy1": {
    title: "第1期 決算公告 | 株式会社TECMAH",
    description: "株式会社TECMAHの第1期（2025年7月14日〜2026年6月30日）決算公告。会社法第440条に基づき貸借対照表を掲載しています。",
    keywords: ["決算公告", "貸借対照表", "法定公告", "第1期"]
  }
};

// 共通メッセージ・文言
export const messages = {
  hero: {
    badge: "AI・データ活用・PdM/PM支援",
    title: "TECMAHは、生成AIとプロダクトマネジメントで事業成長を加速させます",
    subtitle: "プロダクト戦略の立案からデータ基盤の整備、生成AIの活用企画と実装、内製化支援まで。ビジネスインパクトに直結する伴走型チームで、短期間でも確かな成果創出につなげます。"
  },
  cta: {
    primary: "相談する",
    secondary: "サービスを見る",
    consultation: {
      title: "まずはお気軽にご相談ください",
      subtitle: "60分の専門コンサルティングで、お客様の課題を整理し最適な解決策をご提案します。"
    }
  },
  stats: {
    continuationRate: { value: "18%", label: "学習継続率向上" },
    leadTimeReduction: { value: "50%", label: "リードタイム短縮" },
    pilotPeriod: { value: "3ヶ月", label: "パイロット導入" },
    investmentSupport: { value: "100%", label: "投資判断支援" }
  }
};

// フッター情報
export const footer = {
  description: company.description,
  sections: {
    services: {
      title: "サービス",
      // フッター用の短縮ラベル。services の title を機械的に切り詰めると
      // 「生成AI」「新規事業」のように意味が変わるので、表示名は個別に持つ。
      links: [
        { title: "生成AI導入・実装（FDE）", href: "/services/ai-data" },
        { title: "AI導入PM・AI駆動開発", href: "/services/product-management" },
        { title: "データ活用・新規事業", href: "/services/dx-consulting" }
      ]
    },
    company: {
      title: "会社情報",
      links: [
        { title: "会社概要", href: "/about" },
        { title: "事例", href: "/case-studies" },
        { title: "ブログ", href: "/blog" },
        { title: "IR情報", href: "/ir" },
        { title: "電子公告", href: "/koukoku" },
        { title: "お問い合わせ", href: "/contact" },
        { title: "プライバシーポリシー", href: "/privacy" }
      ]
    }
  },
  copyright: `© ${new Date().getFullYear()} ${company.name}. All rights reserved.`
};

// 業績ハイライト — 第1期（2025年7月14日〜2026年6月30日）
// 数値は定時株主総会で承認された計算書類に基づく確定値（円単位）
// P/L は freee 試算表（株式会社TECMAH, 2025-07-14〜2026-06-30）、B/S は /ir/kessan/fy1 の貸借対照表と一致（2026-11-06 照合）
export const irHighlightsPeriod = "第1期（2025年7月14日〜2026年6月30日）";
export const irHighlights: IRHighlight[] = [
  { label: "売上高", value: "6,757,685", unit: "円" },
  { label: "営業利益", value: "1,905,587", unit: "円" },
  { label: "経常利益", value: "1,892,888", unit: "円" },
  { label: "当期純利益", value: "1,405,674", unit: "円" },
  { label: "総資産", value: "7,843,932", unit: "円" },
  { label: "純資産", value: "2,405,674", unit: "円" },
  { label: "自己資本比率", value: "30.7", unit: "%" }
];

// 事業セグメント別の状況
// 当社は単一セグメント（DX支援事業）で、その中で3つのサービスラインを展開
export const irSegmentNote =
  "当社は単一セグメント（DX支援事業）として運営しており、その中で以下の3つのサービスラインを展開しています。";
export const irSegments: IRSegment[] = [
  {
    name: "生成AI・データ活用支援",
    description: "生成AIの導入・活用支援、データ分析基盤の構築、AIエージェントを用いた業務自動化の伴走支援。",
    fy1Status: "第1期の売上の大部分を占める主力サービスライン。長期の伴走型支援案件を中心に安定的に推移しました。"
  },
  {
    name: "PdM/PM伴走支援",
    description: "プロダクトマネジメント・プロジェクトマネジメントの実務伴走。戦略策定からチーム運営、KPI管理まで支援。",
    fy1Status: "生成AI・データ活用支援案件の中で複合的に提供。単独案件としての拡大は第2期以降の課題です。"
  },
  {
    name: "新規事業・DXコンサルティング",
    description: "市場検証・事業計画・KPI設計・オペレーション構築まで、新規事業立ち上げとDX推進を支援。",
    fy1Status: "第1期は実績が限定的でした。第2期以降は、自社で作る事業と事業の売買に経営資源を振り向けます（経営計画を参照）。"
  }
];

// 成長戦略・今後の見通し
export const irStrategy: string[] = [
  "自動化できる事業を成長の柱にする — ゲーム・教材・プロダクトなど、出荷後の稼働がほぼ要らない事業を複数積み上げ、第6期（2031年6月期）には売上の約半分にすることを目指します。",
  "受託は事業をつくる原資 — 生成AIの実装・プロジェクトマネジメント支援の受託で固定費と投資の原資をまかない、第4期から売上に占める比率を下げます。",
  "作る・買う・育てる・売る — 小さな事業を買い取ってAIで運営の手間を減らし、育った事業は売却も選択肢に入れて、次の事業の原資にします。",
  "財務健全性の維持 — 過大な先行投資を避け、黒字経営と手元流動性の確保を優先した堅実な財務運営を継続します。"
];

// リスク要因と対策
export const irRisks: IRRisk[] = [
  {
    risk: "代表者への依存",
    detail: "当社は少人数体制であり、事業運営の大部分を代表取締役に依存しています。代表者に不測の事態が生じた場合、事業継続に重大な影響を及ぼす可能性があります。",
    mitigation: "業務プロセスのドキュメント化と自動化を徹底し、属人性を低減しています。また、ナレッジのコンテンツ資産化により、個人に依存しない収益基盤の構築を進めています。"
  },
  {
    risk: "特定顧客への収益集中",
    detail: "第1期の売上は少数の顧客に集中しており、主要顧客との契約終了・縮小が業績に大きく影響する可能性があります。",
    mitigation: "自動化できる事業（ゲーム・教材・プロダクト）と事業の売買を育て、受託以外の売上の比率を高めることで、収益源の分散を図っています。"
  },
  {
    risk: "生成AI市場の急速な技術変化",
    detail: "当社の主力事業は生成AI関連技術に依存しており、技術の陳腐化や市場環境の急変が競争力に影響する可能性があります。",
    mitigation: "最新技術の継続的な検証・実装を自社業務で日常的に行い、実践知として蓄積することで技術変化への追随力を維持しています。"
  },
  {
    risk: "小規模組織ゆえの事業継続リスク",
    detail: "資本規模・人員規模が小さいため、外部環境の急変や大口案件の失注が資金繰りに影響する可能性があります。",
    mitigation: "固定費を低く抑え、手元流動性の確保を優先する財務運営により、収益変動への耐性を確保しています。"
  }
];

export const irDocuments: IRDocument[] = [
  {
    id: "2026-11-business-plan",
    title: "経営計画（第2期〜第6期）を公表しました",
    date: "2026-11-14",
    type: "お知らせ",
    summary: "2026年7月〜2031年6月の経営計画を公表いたしました。成長の柱を自動化できる事業に置き、事業の売買（買収・売却）を組み合わせて事業を回します。2026年8月22日のお知らせでお伝えした顧問・伴走型サービスの拡充は、本計画で成長の柱から外しました。第2期の見通しは売上高1,131万円・経常利益215万円です。",
    htmlUrl: "/ir/plan"
  },
  {
    id: "2026-08-fy2-policy",
    title: "第2期の経営方針について",
    date: "2026-08-22",
    type: "お知らせ",
    summary: "第1期の決算確定を受け、第2期（2026年7月1日〜2027年6月30日）は収益基盤の安定化を最優先といたします。あわせて、生成AI活用支援における顧問・伴走型サービスの拡充に取り組みます。"
  },
  {
    id: "2026-08-kessan-fy1",
    title: "第1期 決算公告を公開しました",
    date: "2026-08-19",
    type: "法定公告",
    summary: "第1期（2025年7月14日〜2026年6月30日）の決算公告（貸借対照表）を公開いたしました。会社法第440条に基づく法定公告です。",
    htmlUrl: "/ir/kessan/fy1"
  },
  {
    id: "2025-12-kessan-h1",
    title: "第1期 半期報告を公開しました",
    date: "2025-12-30",
    type: "参考資料",
    summary: "2025年7月〜12月の期中の状況を参考資料として公開いたしました。法定の決算公告ではありません。",
    htmlUrl: "/ir/kessan/2025"
  },
  {
    id: "2025-12-ir-page",
    title: "投資家向け情報ページを公開しました",
    date: "2025-12-28",
    type: "お知らせ",
    summary: "当社の法定公告および投資家向け情報を掲載するIRページを公開いたしました。"
  },
  {
    id: "2025-07-establishment",
    title: "株式会社TECMAH 設立のお知らせ",
    date: "2025-07-14",
    type: "プレスリリース",
    summary: "AI・データ活用とプロダクトマネジメント支援を専門とする株式会社TECMAHを設立いたしました。北海道札幌市を拠点に、全国の企業向けDX支援事業を開始します。"
  },
  {
    id: "2025-07-service-start",
    title: "DX支援事業を開始しました",
    date: "2025-07-14",
    type: "お知らせ",
    summary: "生成AI・データ活用支援、PdM/PM伴走、新規事業・DXコンサルティングの3つのサービスを提供開始いたしました。"
  }
];

export const irFAQs: IRFAQ[] = [
  {
    question: "会社の事業内容について教えてください",
    answer: "当社は、AI・データ活用支援、プロダクトマネジメント支援、新規事業・DXコンサルティングを主要事業として、企業のデジタル変革を伴走支援しています。詳細は<a href=\"/services\" class=\"link\">サービスページ</a>をご覧ください。"
  },
  {
    question: "財務情報はどこで確認できますか",
    answer: "本ページの「業績ハイライト」セクションに主要な財務指標を掲載しています。会社法第440条に基づく決算公告（貸借対照表）は<a href=\"/koukoku\" class=\"link\">電子公告ページ</a>に掲載しています（<a href=\"/ir/kessan/fy1\" class=\"link\">第1期 決算公告</a>）。期中の参考資料として<a href=\"/ir/kessan/2025\" class=\"link\">第1期 半期報告（2025年7月〜12月）</a>も公開しています。"
  },
  {
    question: "IRに関するお問い合わせはどこに連絡すればよいですか",
    answer: `IRに関するお問い合わせは、<a href="mailto:info@tecmah.com" class="link">info@tecmah.com</a> までご連絡ください。`
  },
  {
    question: "上場予定はありますか",
    answer: "現時点では上場予定はございません。今後の事業展開により検討してまいります。"
  },
  {
    question: "決算短信や有価証券報告書はありますか",
    answer: "当社は未上場企業のため、決算短信・有価証券報告書などの上場企業向け開示資料は作成していません。会社法に基づく法定公告（決算公告）は<a href=\"/koukoku\" class=\"link\">電子公告ページ</a>で公開しています。"
  }
];

// IR免責事項
export const irDisclaimer: IRDisclaimer = {
  title: "免責事項",
  items: [
    "本ページは情報提供を目的として作成しており、投資勧誘を目的としたものではありません。",
    "記載内容は作成日時点の情報に基づいており、予告なく変更される場合があります。",
    "将来の見通しに関する記述が含まれる場合、実際の結果は外部環境等の要因により変動する可能性があります。",
    "当社は未上場企業のため、決算短信・有価証券報告書などの上場企業向け開示資料は作成していません。",
    "投資判断はご自身の責任において行ってください。"
  ]
};

// 会社情報リンク
// NOTE: 個人のページ（旧 /profile のような個人の経歴書・個人事業のページ）はここに載せない。
// /ir は公告の入口として外部（取引先・金融機関）が参照するページのため、会社の公式情報のみを並べる（Issue #24）。
export const irCompanyLinks: IRCompanyLink[] = [
  {
    title: "電子公告（法定公告）",
    description: "会社法に基づく決算公告（貸借対照表）など、当社の法定公告を掲載しています。",
    href: "/koukoku",
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>`
  },
  {
    title: "会社概要",
    description: "会社の基本情報、設立、所在地、代表者情報をご覧いただけます。",
    href: "/about",
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>`
  },
  {
    title: "事業内容・サービス",
    description: "AI・データ活用支援、PdM/PM伴走、DXコンサルティングの詳細をご覧いただけます。",
    href: "/services",
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>`
  }
];

// ナビゲーション情報
export const navigation = {
  main: [
    { title: "ホーム", href: "/" },
    { title: "サービス", href: "/services" },
    { title: "会社概要", href: "/about" },
    { title: "事例", href: "/case-studies" },
    { title: "ブログ", href: "/blog" },
    { title: "IR情報", href: "/ir" }
  ],
  cta: { title: "ご相談予約", href: "/contact" }
};