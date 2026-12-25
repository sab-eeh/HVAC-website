// Cleans article HTML from the feed before it is stored and shown on the site.
// Allowlist approach: every tag and attribute not listed below is removed.

import { decodeEntities } from "./feed.js";

const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "hr",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "mark",
  "small",
  "sub",
  "sup",
  "span",
  "ul",
  "ol",
  "li",
  "dl",
  "dt",
  "dd",
  "blockquote",
  "q",
  "cite",
  "code",
  "pre",
  "kbd",
  "a",
  "img",
  "figure",
  "figcaption",
  "picture",
  "source",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "caption",
  "details",
  "summary",
  "iframe",
]);

// Tags removed together with everything inside them.
const DROP_WITH_CONTENT = [
  "script",
  "style",
  "noscript",
  "template",
  "object",
  "embed",
  "form",
  "svg",
  "math",
  "head",
  "title",
  "button",
  "select",
  "textarea",
];

const ALLOWED_ATTRS = {
  a: ["href", "title"],
  img: ["src", "alt", "title", "width", "height", "srcset", "sizes"],
  source: ["srcset", "type", "media", "sizes"],
  th: ["colspan", "rowspan", "scope"],
  td: ["colspan", "rowspan"],
  ol: ["start", "type"],
  iframe: ["src", "title", "width", "height", "allowfullscreen"],
};

const VIDEO_EMBED =
  /^https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com|player\.vimeo\.com)\/embed\//i;

function safeUrl(value, { allowRelative = true } = {}) {
  const v = decodeEntities(value)
    .trim()
    .replace(/[\u0000-\u001f\s]+/g, "");
  if (/^(https?:|mailto:|tel:)/i.test(v)) return v;
  if (allowRelative && /^(\/(?!\/)|#)/.test(v)) return v;
  return null; // javascript:, data:, vbscript:, protocol-relative, etc.
}

function escapeAttr(v) {
  return v
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function parseAttrs(raw) {
  const attrs = {};
  const re = /([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m;
  while ((m = re.exec(raw))) attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? "";
  return attrs;
}

function cleanTag(tag, rawAttrs, siteHost) {
  const allowed = ALLOWED_ATTRS[tag] ?? [];
  const attrs = parseAttrs(rawAttrs);
  const out = [];

  for (const name of allowed) {
    if (!(name in attrs)) continue;
    let value = attrs[name];
    if (name === "href") {
      value = safeUrl(value);
      if (!value) continue;
    }
    if (name === "src" || name === "srcset") {
      if (name === "src") {
        value = safeUrl(value, { allowRelative: false });
        if (!value) continue;
        if (tag === "iframe" && !VIDEO_EMBED.test(value)) return null; // drop non-video iframes
      } else if (/javascript:|data:/i.test(value)) continue;
    }
    if (name === "allowfullscreen") {
      out.push("allowfullscreen");
      continue;
    }
    out.push(`${name}="${escapeAttr(decodeEntities(value))}"`);
  }

  if (tag === "iframe" && !out.some((a) => a.startsWith("src="))) return null;
  if (tag === "img") {
    if (!out.some((a) => a.startsWith("src="))) return null;
    if (!out.some((a) => a.startsWith("alt="))) out.push('alt=""');
    out.push('loading="lazy"', 'decoding="async"');
  }
  if (tag === "iframe") out.push('loading="lazy"');
  if (tag === "a") {
    const href = attrs.href ? safeUrl(attrs.href) : null;
    let external = false;
    try {
      external =
        !!href && /^https?:/i.test(href) && new URL(href).host.replace(/^www\./, "") !== siteHost;
    } catch {
      external = false;
    }
    if (external) out.push('target="_blank"', 'rel="noopener noreferrer"');
  }
  return out.length ? ` ${out.join(" ")}` : "";
}

/**
 * @param {string} html  article HTML from the feed
 * @param {object} opts
 * @param {string} [opts.siteHost]   e.g. "advancethermocare.com" (links to it are not opened in a new tab)
 * @param {string} [opts.featuredImage]  removed from the body if it is the first image, to avoid showing it twice
 */
export function sanitizeArticleHtml(html, { siteHost = "", featuredImage = "", title = "" } = {}) {
  let s = String(html ?? "");

  // Soro may repeat the article title as a heading at the top of the body.
  // The page already shows the title, so drop that first heading if it matches.
  if (title) {
    const lead = s.match(/^\s*(?:<!--[\s\S]*?-->\s*)*<(h[12])\b[^>]*>([\s\S]*?)<\/\1\s*>/i);
    const norm = (t) =>
      decodeEntities(t.replace(/<[^>]+>/g, ""))
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
    if (lead && norm(lead[2]) && norm(title).startsWith(norm(lead[2]))) s = s.slice(lead[0].length);
  }

  s = s.replace(/<!--[\s\S]*?-->/g, "").replace(/<!\[CDATA\[|\]\]>/g, "");
  for (const t of DROP_WITH_CONTENT) {
    s = s.replace(new RegExp(`<${t}\\b[\\s\\S]*?<\\/${t}\\s*>`, "gi"), "");
    s = s.replace(new RegExp(`<${t}\\b[^>]*>`, "gi"), "");
  }

  // The page already has an <h1> (the article title): demote any h1 in the body.
  s = s.replace(/<(\/?)h1\b/gi, "<$1h2");

  // Removing a tag can glue the text around it into a new tag ("<<x>script>"),
  // so repeat until nothing changes.
  // Drop whole non-video iframes (opening and closing tag) before tag cleaning,
  // so no stray "</iframe>" is left behind.
  s = s.replace(/<iframe\b([^>]*)>([\s\S]*?)<\/iframe\s*>/gi, (match, attrs) => {
    const src = /\ssrc\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)?.[1] ?? "";
    return VIDEO_EMBED.test(src) ? match : "";
  });
  const cleanTags = (input) =>
    input.replace(
      /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:\s[^>]*)?)>/g,
      (match, closing, rawTag, rawAttrs) => {
        const tag = rawTag.toLowerCase();
        if (!ALLOWED_TAGS.has(tag)) return "";
        if (closing) return `</${tag}>`;
        const attrs = cleanTag(tag, rawAttrs.replace(/\/\s*$/, ""), siteHost);
        return attrs === null ? "" : `<${tag}${attrs}>`;
      },
    );
  for (let i = 0; i < 10; i++) {
    const next = cleanTags(s);
    if (next === s) break;
    s = next;
  }

  // Every "<" that does not start a complete, allowed tag becomes text, so broken
  // markup like "<scr" can never open a tag or swallow the rest of the page.
  const tagNames = [...ALLOWED_TAGS].join("|");
  s = s.replace(new RegExp(`<(?!\\/?(?:${tagNames})(?:\\s[^<>]*)?>)`, "gi"), "&lt;");

  if (featuredImage) {
    const first = s.match(/<img\s[^>]*src="([^"]+)"[^>]*>/i);
    if (first && first.index < 400 && sameImage(decodeEntities(first[1]), featuredImage)) {
      s = s
        .replace(first[0], "")
        .replace(/<figure>\s*(<figcaption>[\s\S]*?<\/figcaption>)?\s*<\/figure>/i, "");
    }
  }

  return s.replace(/<p>\s*(&nbsp;| )?\s*<\/p>/gi, "").trim();
}

function sameImage(a, b) {
  const clean = (u) => {
    try {
      const x = new URL(u);
      return `${x.host}${x.pathname}`.toLowerCase();
    } catch {
      return u.toLowerCase();
    }
  };
  return clean(a) === clean(b);
}
