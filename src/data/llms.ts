// AI（検索AI・エージェント・LLM）向けの会社情報テキストを組み立てる。
//
// 人が読むページは要点に絞り、細かい経歴・実績の数字はここにまとめて
// /llms.txt（概要）と /llms-full.txt（詳細）として配信する（llms.txt の慣習に合わせた Markdown）。
// 文言・数字は content.ts / ceo-profile.ts を正とし、ここでは並べるだけ（二重管理しない）。
import { company, services, serviceOutcomes, caseStudies, navigation } from "./content";
import { ceoProfile, ceoMetrics, ceoAchievements, careerHighlights } from "./ceo-profile";
import { getNoteArticles, NOTE_PROFILE_URL } from "./note-feed";

const site = company.contact.website;

export function buildLlmsTxt(): string {
  return [
    `# ${company.name}（${company.nameEn}）`,
    "",
    `> ${company.description}`,
    "",
    "## 会社の概要",
    `- 事業: ${company.tagline}`,
    `- 代表者: ${ceoProfile.role} ${ceoProfile.name}（${ceoProfile.title}）`,
    `- 設立: ${company.established}年`,
    `- 所在地: ${company.address.full}（業務はフルリモートで全国対応）`,
    `- 連絡先: ${company.contact.email}／お問い合わせフォーム ${site}/contact`,
    "",
    "## サービス",
    ...services.map((s) => `- [${s.title}](${site}${s.href}): ${s.description}`),
    "",
    "## 詳しい情報",
    `- [会社と代表の詳細（経歴・実績の数字・事例）](${site}/llms-full.txt): AI向けの詳細版`,
    `- [ブログ](${site}/blog): 生成AIを仕事で試した記録（原文は ${NOTE_PROFILE_URL}）`,
    ...navigation.main
      .filter((n) => !["/", "/blog"].includes(n.href))
      .map((n) => `- [${n.title}](${site}${n.href})`),
    ""
  ].join("\n");
}

export async function buildLlmsFullTxt(): Promise<string> {
  const articles = await getNoteArticles(20);
  return [
    buildLlmsTxt().trimEnd(),
    "",
    "---",
    "",
    `## 代表者: ${ceoProfile.name}（${ceoProfile.nameKana}）`,
    `- 肩書き: ${ceoProfile.role} / ${ceoProfile.title}`,
    ...ceoMetrics.map((m) => `- ${m.label}: ${m.value}`),
    "",
    "### 直近の実績（数字）",
    ...ceoAchievements.map((a) => `- ${a.value}: ${a.label}`),
    "",
    "### 経歴（新しい順。取引先の社名は守秘のため領域表記）",
    ...careerHighlights.map((c) => `- ${c.period}｜${c.organization}｜${c.role}: ${c.summary}`),
    "",
    "## サービスの詳細",
    ...services.flatMap((s) => [
      `### ${s.title}`,
      s.description,
      ...s.features.map((f) => `- ${f}`),
      ...(serviceOutcomes[s.id] ?? []).map((o) => `- 成果: ${o.metric} ${o.value}（${o.label}）`),
      `- 詳細: ${site}${s.href}`,
      ""
    ]),
    "## 事例（会社としての支援実績。社名は匿名）",
    ...caseStudies.map(
      (c) => `- ${c.title}／${c.subtitle}（${c.industry}）: ${c.description}。成果: ${c.result.metric} ${c.result.value}（${c.result.description}） 詳細: ${site}/case-studies/${c.id}`
    ),
    "",
    "## ブログの最近の記事",
    ...articles.map((a) => `- [${a.title}](${a.link})（${a.pubDate.slice(0, 10)}）`),
    ""
  ].join("\n");
}
