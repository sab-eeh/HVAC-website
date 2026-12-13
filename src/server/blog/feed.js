// Reads a blog feed (RSS 2.0, Atom or JSON Feed) into plain article objects.
// No dependencies, so it runs anywhere the site runs.
//
// Soro's feed gives: title, full HTML content, featured image URL, publication
// date, excerpt and article URL. This parser also accepts the common alternative
// tag names for each of those, so small changes in the feed don't break imports.

const ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  hellip: "…",
  copy: "©",
  reg: "®",
  trade: "™",
  deg: "°",
};

export function decodeEntities(text) {
  if (!text) return "";
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === "#") {
      const n =
        code[1] === "x" || code[1] === "X"
          ? parseInt(code.slice(2), 16)
          : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : match;
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Text inside <tag>…</tag>. CDATA is returned as-is; otherwise entities are decoded.
function tagText(xml, names) {
  for (const name of names) {
    const re = new RegExp(
      `<${escapeRegExp(name)}(?:\\s[^>]*)?>([\\s\\S]*?)</${escapeRegExp(name)}>`,
      "i",
    );
    const m = xml.match(re);
    if (!m) continue;
    const inner = m[1].trim();
    const cdata = inner.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
    if (cdata) return cdata[1].trim();
    // Several CDATA sections or mixed content: unwrap them all.
    if (inner.includes("<![CDATA["))
      return inner.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim();
    return decodeEntities(inner).trim();
  }
  return "";
}

// Value of an attribute on the first matching self-closing or open tag.
function tagAttr(xml, names, attr, filter) {
  for (const name of names) {
    const re = new RegExp(`<${escapeRegExp(name)}\\s([^>]*?)/?>`, "gi");
    let m;
    while ((m = re.exec(xml))) {
      const attrs = m[1];
      if (filter && !filter(attrs)) continue;
      const a = attrs.match(new RegExp(`\\b${attr}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
      if (a) return decodeEntities(a[2] ?? a[3] ?? "").trim();
    }
  }
  return "";
}

function blocks(xml, name) {
  const re = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "gi");
  const out = [];
  let m;
  while ((m = re.exec(xml))) out.push(m[1]);
  return out;
}

function firstImgSrc(html) {
  const m = html?.match(/<img\s[^>]*?src\s*=\s*("([^"]+)"|'([^']+)')/i);
  return m ? decodeEntities(m[2] ?? m[3]) : "";
}

function parseRssItem(item) {
  const link = tagText(item, ["link"]) || tagAttr(item, ["link"], "href");
  const content = tagText(item, ["content:encoded", "content", "body"]);
  const description = tagText(item, ["description", "summary", "excerpt"]);
  const image =
    tagAttr(item, ["media:content"], "url", (a) => !/medium\s*=\s*["'](?!image)/i.test(a)) ||
    tagAttr(item, ["media:thumbnail"], "url") ||
    tagAttr(
      item,
      ["enclosure"],
      "url",
      (a) => !/type\s*=/i.test(a) || /type\s*=\s*["']image\//i.test(a),
    ) ||
    tagText(item, ["image", "featured_image", "featuredImage", "image_url"]) ||
    tagAttr(item, ["image"], "url") ||
    firstImgSrc(content) ||
    firstImgSrc(description);
  return {
    guid: tagText(item, ["guid", "id"]) || link,
    title: tagText(item, ["title"]),
    link,
    contentHtml: content || description,
    excerpt: content ? description : "",
    imageUrl: image,
    publishedAt: tagText(item, ["pubDate", "dc:date", "published", "updated", "date"]),
  };
}

function parseAtomEntry(entry) {
  const link =
    tagAttr(
      entry,
      ["link"],
      "href",
      (a) => !/rel\s*=/i.test(a) || /rel\s*=\s*["']alternate["']/i.test(a),
    ) || tagAttr(entry, ["link"], "href");
  const content = tagText(entry, ["content"]);
  const summary = tagText(entry, ["summary"]);
  return {
    guid: tagText(entry, ["id"]) || link,
    title: tagText(entry, ["title"]),
    link,
    contentHtml: content || summary,
    excerpt: content ? summary : "",
    imageUrl:
      tagAttr(entry, ["media:content"], "url") ||
      tagAttr(entry, ["media:thumbnail"], "url") ||
      tagAttr(
        entry,
        ["link"],
        "href",
        (a) => /rel\s*=\s*["']enclosure["']/i.test(a) && /image\//i.test(a),
      ) ||
      firstImgSrc(content),
    publishedAt: tagText(entry, ["published", "updated"]),
  };
}

function parseJsonFeed(json) {
  const items = Array.isArray(json?.items) ? json.items : Array.isArray(json) ? json : [];
  return items.map((it) => ({
    guid: String(it.id ?? it.guid ?? it.url ?? ""),
    title: it.title ?? "",
    link: it.url ?? it.link ?? "",
    contentHtml: it.content_html ?? it.contentHtml ?? it.content ?? it.html ?? "",
    excerpt: it.summary ?? it.excerpt ?? it.description ?? "",
    imageUrl: it.image ?? it.featured_image ?? it.featuredImage ?? it.banner_image ?? "",
    publishedAt: it.date_published ?? it.published_at ?? it.publishedAt ?? it.date ?? "",
  }));
}

/** Parse feed text into raw items. Throws if the text is not a recognisable feed. */
export function parseFeed(text) {
  const body = (text ?? "").replace(/^﻿/, "").trim();
  if (body.startsWith("{") || body.startsWith("[")) return parseJsonFeed(JSON.parse(body));
  if (/<rss[\s>]|<rdf:RDF[\s>]|<channel[\s>]/i.test(body))
    return blocks(body, "item").map(parseRssItem);
  if (/<feed[\s>]/i.test(body)) return blocks(body, "entry").map(parseAtomEntry);
  throw new Error("The feed URL did not return an RSS, Atom or JSON feed");
}

export function stripTags(html) {
  return decodeEntities(
    (html ?? "")
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<br\s*\/?>|<\/(p|div|li|h[1-6])>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

export function truncate(text, max) {
  if (!text || text.length <= max) return text ?? "";
  const cut = text.slice(0, max - 1);
  const atSpace = cut.lastIndexOf(" ");
  return `${(atSpace > max * 0.6 ? cut.slice(0, atSpace) : cut).replace(/[\s,;:.\-–—]+$/, "")}…`;
}

export function slugify(text) {
  return (text ?? "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90)
    .replace(/-+$/g, "");
}

// Prefer the slug Soro already chose (last part of the article URL), else the title.
export function slugFor(item) {
  try {
    if (item.link) {
      const last = new URL(item.link).pathname.split("/").filter(Boolean).pop();
      const s = slugify(decodeURIComponent(last ?? "").replace(/\.html?$/i, ""));
      if (s && s.length >= 3 && !/^\d+$/.test(s)) return s;
    }
  } catch {
    // not a valid URL: fall through to the title
  }
  return slugify(item.title) || `article-${Date.now()}`;
}

function toDate(value) {
  const d = value ? new Date(value) : null;
  return d && !Number.isNaN(d.getTime()) ? d : null;
}

function absoluteImage(url, base) {
  if (!url) return null;
  try {
    const u = new URL(url, base || undefined);
    return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
  } catch {
    return null;
  }
}

/** Turn raw feed items into clean records ready for the database (HTML not yet sanitized). */
export function normalizeItems(rawItems) {
  return rawItems
    .filter((it) => it.title && (it.contentHtml || it.excerpt))
    .map((it) => {
      const excerptSource = it.excerpt ? stripTags(it.excerpt) : stripTags(it.contentHtml);
      return {
        guid: (it.guid || it.link || it.title).trim(),
        slug: slugFor(it),
        title: stripTags(it.title),
        excerpt: truncate(excerptSource, 300),
        content_html: it.contentHtml || `<p>${it.excerpt}</p>`,
        image_url: absoluteImage(it.imageUrl, it.link),
        source_url: it.link || null,
        published_at: (toDate(it.publishedAt) ?? new Date()).toISOString(),
      };
    });
}
