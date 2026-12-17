// 代表者紹介データ（/about の「代表者プロフィール」で使用）
//
// 旧 /profile（経歴書LP）は Issue #24 の案Cにより廃止し、会社概要の代表者紹介に統合した。
// 会社サイトに載せるのは「代表者紹介として妥当な範囲」に絞る:
// - 個人の連絡先・年齢・全職歴は載せない（フルの職務経歴書は個人チャネルで管理）
// - 個人事業・フリーランスとしての営業要素（稼働可否・単価など）は載せない
// - 経歴は「代表個人の経歴」なので、法人で受けた仕事に限らず個人事業で受けた仕事も載せてよい（2026-12-17 代表確認）

export interface CeoProfile {
  name: string;
  nameKana: string;
  role: string;
  title: string;
  image: string;
}

export interface CeoMetric {
  value: string;
  label: string;
}

export interface CareerHighlight {
  id: string;
  period: string;
  organization: string;
  role: string;
  summary: string;
}

export const ceoProfile: CeoProfile = {
  name: "松浦 賢孝",
  nameKana: "マツウラ ヨシノリ",
  role: "代表取締役",
  title: "生成AI導入PM / FDE（Forward Deployed Engineer）",
  image: "/images/ceo-profile.png"
};

// 代表者個人の通算値。会社（TECMAH）としての支援実績（/case-studies）とは別物なのでラベルで区別する。
export const ceoMetrics: readonly CeoMetric[] = [
  { value: "10年以上", label: "開発・マネジメントの実務経験" },
  { value: "15件以上", label: "参画プロジェクト（代表者個人の通算）" },
  { value: "8領域", label: "ドメイン経験（教育・人材・不動産・保険・ヘルスケアほか）" },
  { value: "2020年〜", label: "フルリモートでのプロジェクト推進" }
];

// 直近の定量実績（代表者個人）。面談・提案で話す数字と一致させること。
// 出典: 職務経歴書（ai-issue-director docs/2026/misc/職務経歴書/README.md の自己PR）
export const ceoAchievements: readonly CeoMetric[] = [
  { value: "915,235件", label: "国家プロジェクト（GENIAC）の本番データ移行を完遂（全19テーブル・最大4,717万件のテーブルを含む）" },
  { value: "約18倍", label: "表記ゆれで45%を取りこぼしていた横断検索を全件ヒットにし、DB処理を高速化" },
  { value: "月約4.2万円", label: "夜間・週末の自動停止設計でクラウド費用を削減（EC2 584時間／RDS 560時間）" }
];

// 主な経歴（抜粋）。新しい順。
//
// 取引先の社名は掲載しない（/case-studies と同じ匿名化方針）。organization は
// 「◯◯領域の事業会社」形式の領域表記に統一する。実名を出す場合は取引先ごとに個別許諾を取ること。
// 公的事業名（GENIAC）は公表されている事業名のため記載する。
//
// id は `career-<開始年>-<ドメイン>` 形式。社名由来の語は使わない（公開リポジトリのソースに残るため）。
// /case-studies 側の id とは意図的に一致させない。一致させると経歴と事例を突合するキーになってしまう。
export const careerHighlights: readonly CareerHighlight[] = [
  {
    id: "tecmah-2025",
    period: "2025年7月〜現在",
    organization: "株式会社TECMAH",
    role: "代表取締役",
    summary: "生成AIの導入PM・FDE、AI駆動開発の導入支援、データ活用・新規事業の伴走を提供。自社でもAIエージェントによる業務自動化を日常運用し、その記録をブログで発信。"
  },
  {
    id: "career-2026-llmapp",
    period: "2026年9月〜現在",
    organization: "データ活用・AI実装領域の事業会社",
    role: "PM / 開発チームリーダー",
    summary: "LLMアプリ開発案件のPM。要件整理からリリースまでのマネジメント、開発チームのタスク分解・進捗・品質管理、ステークホルダーとのスコープ調整を担当。"
  },
  {
    id: "career-2026-genai-paas",
    period: "2026年5月〜現在",
    organization: "生成AI（LLM）開発企業",
    role: "PM / Tech PM 兼 FDE",
    summary: "大手企業向け生成AI（LLM・RAG・エージェント）導入プロジェクトのPM。経済産業省・NEDOのGENIAC第4期案件ではTech PM兼FDEとして7名（全体11名）のQCDSを管理しながら自ら実装し、データ移行基盤（Python約3,900行・テスト1,811件）を単独で構築して本番移行を完遂。"
  },
  {
    id: "career-2025-mgmtconsult",
    period: "2025年10月〜2026年8月",
    organization: "経営コンサルティング領域の事業会社",
    role: "PM / 業務コンサルタント",
    summary: "中小企業向け「経営計画 × 財務の見える化」サービスの再設計。支援プロセスと指標体系を設計し、段階的なDXロードマップを経営層に提案・合意形成。"
  },
  {
    id: "career-2025-hr",
    period: "2025年10月〜2026年6月",
    organization: "人材サービス領域の事業会社",
    role: "Lead PM / データアナリスト",
    summary: "派遣スタッフの継続就業とマッチング精度の向上に向けたデータ活用。KPI体系の設計、離職要因の構造化、施策の優先順位付けと実行ロードマップを策定。"
  },
  {
    id: "career-2025-edtech",
    period: "2025年4月〜9月",
    organization: "教育領域の事業会社",
    role: "PMO / SE",
    summary: "AI教育プロダクトのアダプティブドリル改善。つまずき判定アルゴリズムの設計と、LLMを活用した個別最適化機能の企画、モデルのファインチューニングを担当。"
  },
  {
    id: "career-2025-analytics",
    period: "2025年2月〜5月",
    organization: "音声解析領域の事業会社",
    role: "PM / SE",
    summary: "音声データ解析による異常検知。音声認識アルゴリズム開発とデータ環境の整備。"
  },
  {
    id: "career-2024-retail",
    period: "2024年10月〜2025年3月",
    organization: "小売・接客領域の事業会社",
    role: "PdM / AE",
    summary: "Azure OpenAI と RAG 構成によるインタラクティブミラー開発。音声UIからナレッジベースへアクセスする体験を実装し、クラウドネイティブ構成でデモ環境を構築。"
  },
  {
    id: "career-2023-newbiz",
    period: "2023年9月〜2024年4月",
    organization: "AI領域の事業会社",
    role: "PM / PMO",
    summary: "生成AIによる新規事業創出。市場調査・有識者インタビュー・PoC構築からビジネスモデルの検証、チャットボットの開発・運用まで担当。"
  },
  {
    id: "career-2021-pmo",
    period: "2021年〜2023年",
    organization: "エンタメ・Web3・ヘルスケア領域の事業会社",
    role: "PM / PMO / SE",
    summary: "動画クリエイター向け業務システムのPM（12名）、NFT・トークン決済のサーバーサイド開発、睡眠ヘルスケアアプリのオフショア開発PMなど。"
  },
  {
    id: "career-2020-realestate",
    period: "2020年8月〜2021年3月",
    organization: "不動産領域の事業会社",
    role: "CTO / PM",
    summary: "不動産系Web・スマホアプリと対話型AI受付システムの開発をオフショア体制で統括。"
  },
  {
    id: "early-career",
    period: "2014年〜2020年",
    organization: "SIer・事業会社（複数）",
    role: "SE / チームリーダー",
    summary: "通信・官公庁・医療・保険領域の基幹システム開発。最大20名のチームを統括。"
  }
];
