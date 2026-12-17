// ブログ（note）の記事一覧。ビルド時に note の RSS を読み、失敗したらスナップショットに戻す。
//
// - 書く場所は note（https://note.com/tecmah）のまま。HP はビルドのたびに最新記事を取り込んで並べるだけ。
// - サイトは静的ビルドなので、記事一覧を新しく保つには定期ビルドが要る（deploy.yml の schedule）。
// - ネットワークが無い環境（CI 以外のローカル・サンドボックス）でもビルドが通るよう、
//   取得に失敗したら note-feed.snapshot.json を使う。
import snapshot from "./note-feed.snapshot.json";

export const NOTE_PROFILE_URL = "https://note.com/tecmah";
const NOTE_RSS_URL = "https://note.com/tecmah/rss";

export interface NoteArticle {
  title: string;
  link: string;
  pubDate: string; // ISO 8601
  thumbnail?: string;
  excerpt: string;
}

const decodeEntities = (s: string): string =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

const pick = (xml: string, tag: string): string | undefined => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  if (!m) return undefined;
  return m[1].replace(/^\s*<!\[CDATA\[/, "").replace(/\]\]>\s*$/, "").trim();
};

// 抜粋は description の HTML からタグを除いた先頭の一文程度にする（「続きをみる」リンクは落とす）
const toExcerpt = (html: string): string => {
  const text = decodeEntities(
    html
      .replace(/<a [^>]*>続きをみる<\/a>/g, "")
      .replace(/<figcaption>[\s\S]*?<\/figcaption>/g, "")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 90 ? `${text.slice(0, 90)}…` : text;
};

export const parseNoteRss = (xml: string): NoteArticle[] =>
  [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map(([, item]) => {
      const title = decodeEntities(pick(item, "title") ?? "");
      const link = pick(item, "link") ?? "";
      const date = new Date(pick(item, "pubDate") ?? "");
      return {
        title,
        link,
        pubDate: Number.isNaN(date.getTime()) ? "" : date.toISOString(),
        thumbnail: pick(item, "media:thumbnail"),
        excerpt: toExcerpt(pick(item, "description") ?? "")
      };
    })
    .filter((a) => a.title && a.link.startsWith("https://note.com/"));

let cache: NoteArticle[] | undefined;

export async function getNoteArticles(limit?: number): Promise<NoteArticle[]> {
  if (!cache) {
    try {
      const res = await fetch(NOTE_RSS_URL, { signal: AbortSignal.timeout(10_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const parsed = parseNoteRss(await res.text());
      if (parsed.length === 0) throw new Error("記事が0件");
      cache = parsed;
    } catch (e) {
      console.warn(`[note-feed] RSS の取得に失敗したためスナップショットを使います: ${(e as Error).message}`);
      cache = snapshot.items as NoteArticle[];
    }
  }
  return typeof limit === "number" ? cache.slice(0, limit) : cache;
}

export const formatJaDate = (iso: string): string => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  // JST で表示する
  return new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "long", day: "numeric" }).format(d);
};
