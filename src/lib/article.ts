// Gets an article's full text for the in-app reader, and makes HTML safe to show.

import DOMPurify from "dompurify";
import { Readability } from "@mozilla/readability";
import { db, type Feed, type Item } from "./db";
import { htmlToText } from "./parse";
import { fetchViaProxy } from "./proxy";
import { imageFromPage } from "./preview-image";
import { isTrackingPixel } from "./trackers";
import { youTubeId } from "./youtube";

/** Feed content with at least this much text is treated as the full article. */
const FULL_TEXT_CHARS = 1500;

export interface ArticleContent {
  html: string;
  source: "feed" | "page";
}

/** True when the feed itself carries the whole article, so no page fetch is needed. */
export function feedHasFullText(item: Item): boolean {
  return !!item.content && htmlToText(item.content).length >= FULL_TEXT_CHARS;
}

/**
 * Whether to fetch the web page for the full text. Only when the feed's text is
 * short and the link goes to the feed's own site: then it's a cut-off preview.
 * Link blogs (like Daring Fireball) point to other sites, and their short feed
 * text is the actual post, so we keep it.
 */
export function shouldLoadFullText(item: Item, feed: Feed | undefined): boolean {
  if (!item.link || item.fullContent || feedHasFullText(item)) return false;
  // A video page has no article to pull out; the reader shows the video instead.
  if (youTubeId(item.link)) return false;
  const site = feed?.siteUrl ?? feed?.url;
  return !!site && hostOf(item.link) === hostOf(site);
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

/**
 * Fetches the article page and pulls out the main text with Mozilla Readability
 * (the engine behind Firefox Reader View). The result is cached on the item.
 * Returns null when the page can't be loaded or has less text than the feed.
 */
export async function loadFullArticle(item: Item): Promise<string | null> {
  if (item.fullContent) return item.fullContent;
  if (!item.link) return null;

  const res = await fetchViaProxy(item.link);
  if (!res.contentType.includes("html") && !/<html|<body/i.test(res.text.slice(0, 2000))) return null;

  // The page is here anyway: pick up its preview image for the list if the post has none.
  if (!item.image && !item.imageChecked) {
    const image = imageFromPage(res.text, res.finalUrl);
    await db.items.update(item.id, image ? { image, imageChecked: 1 } : { imageChecked: 1 });
  }

  const doc = new DOMParser().parseFromString(res.text, "text/html");
  // Let Readability turn relative links and images into full addresses.
  const base = doc.createElement("base");
  base.href = res.finalUrl;
  doc.head.prepend(base);

  const parsed = new Readability(doc, { keepClasses: false }).parse();
  if (!parsed?.content) return null;

  const pageText = htmlToText(parsed.content).length;
  const feedText = item.content ? htmlToText(item.content).length : 0;
  if (pageText <= feedText) return null;

  await db.items.update(item.id, { fullContent: parsed.content });
  return parsed.content;
}

const FORBID_TAGS = ["style", "script", "iframe", "object", "embed", "form", "input", "button", "textarea", "select"];
/** Everything that loads a file from the site, left out when pictures are turned off. */
const MEDIA_TAGS = ["img", "picture", "source", "video", "audio", "track"];
const FORBID_ATTR = ["style", "class", "id", "srcset", "sizes", "width", "height"];

/**
 * Cleans article HTML for display: removes scripts, embeds, forms and inline styles,
 * leaves out tracking pixels, makes links and images absolute, opens links in a new tab, and loads images lazily
 * without telling the site where you're reading. With images off, pictures, video and audio
 * are left out, so nothing is loaded from the site.
 */
export function sanitiseArticle(html: string, baseUrl?: string, images = true): string {
  const absolute = (value: string | null) => {
    if (!value) return null;
    try {
      const url = new URL(value, baseUrl);
      return url.protocol === "http:" || url.protocol === "https:" || url.protocol === "mailto:" ? url.toString() : null;
    } catch {
      return null;
    }
  };

  // Tracking pixels go before anything else, while their width and height are still there.
  DOMPurify.addHook("uponSanitizeElement", (node) => {
    if (node instanceof Element && node.tagName === "IMG") {
      const src = node.getAttribute("src") ?? node.getAttribute("data-src");
      if (isTrackingPixel(absolute(src), node.getAttribute("width"), node.getAttribute("height"))) node.remove();
    }
    // A site's little button icons: without their width and height (removed below) a browser
    // draws an SVG at 300×150, which leaves a big empty box.
    if (node instanceof Element && node.nodeName.toLowerCase() === "svg") {
      const size = Math.max(Number(node.getAttribute("width")) || 0, Number(node.getAttribute("height")) || 0);
      if ((size > 0 && size <= 48) || node.getAttribute("aria-hidden") === "true") node.remove();
    }
  });
  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    if (node.tagName === "A") {
      const href = absolute(node.getAttribute("href"));
      if (href) {
        node.setAttribute("href", href);
        node.setAttribute("target", "_blank");
        node.setAttribute("rel", "noopener noreferrer");
      } else {
        node.removeAttribute("href");
      }
    }
    if (node.tagName === "IMG") {
      const src = absolute(node.getAttribute("src") ?? node.getAttribute("data-src"));
      if (src) node.setAttribute("src", src);
      else node.remove();
      node.setAttribute("loading", "lazy");
      node.setAttribute("decoding", "async");
      node.setAttribute("referrerpolicy", "no-referrer");
    }
  });
  try {
    const forbid = images ? FORBID_TAGS : [...FORBID_TAGS, ...MEDIA_TAGS];
    return tidyArticle(DOMPurify.sanitize(html, { FORBID_TAGS: forbid, FORBID_ATTR }));
  } finally {
    DOMPurify.removeHook("afterSanitizeAttributes");
    DOMPurify.removeHook("uponSanitizeElement");
  }
}

/** Text shorter than this, before the article's first real paragraph, can be byline or date clutter. */
const SHORT = 60;

/**
 * Some pages (ABC News breaking stories, for one) come through Readability with their header still
 * attached: the author and topic links as a bulleted list, and a "Posted … updated …" line. The
 * reader already shows the source and date, so that clutter is dropped, but only before the
 * article's first real paragraph, so lists and dates in the story itself stay. Empty list items
 * and "follow this author" boxes are dropped too.
 */
export function tidyArticle(html: string): string {
  const root = document.createElement("template");
  root.innerHTML = html;
  const body = root.content;
  const before = root.innerHTML;
  const done = () => (root.innerHTML === before ? html : root.innerHTML);

  // List items left empty once the site's buttons are gone show as stray bullets.
  for (const li of body.querySelectorAll("li")) {
    if (!text(li) && !li.querySelector("img, picture, video, audio")) removeWithEmptyParents(li);
  }
  // "Follow topics and authors…" boxes at the end of The Verge's articles, with their list of names.
  for (const el of body.querySelectorAll("p")) {
    if (!/^follow topics and authors\b/i.test(text(el))) continue;
    let next = el.nextElementSibling;
    while (next && /^(UL|OL)$/.test(next.tagName) && [...next.children].every((li) => text(li).length <= SHORT)) {
      const after = next.nextElementSibling;
      removeWithEmptyParents(next);
      next = after;
    }
    removeWithEmptyParents(el);
  }

  // The first real paragraph: long enough, and not itself a date line or part of a list.
  const lead = [...body.querySelectorAll("p, blockquote")].find(
    (el) => text(el).length >= 80 && !el.querySelector("time") && !el.closest("li"),
  );
  if (!lead) return done();
  const beforeLead = (el: Element) => !!(el.compareDocumentPosition(lead) & Node.DOCUMENT_POSITION_FOLLOWING) && !el.contains(lead);

  const clutter: Element[] = [];
  for (const list of body.querySelectorAll("ul, ol")) {
    const items = [...list.children];
    const linksOnly =
      items.length > 0 &&
      items.every((li) => {
        const words = text(li);
        const linked = [...li.querySelectorAll("a")].map(text).join(" ");
        return words.length <= SHORT && linked.length >= words.length - 1;
      });
    if (linksOnly && beforeLead(list)) clutter.push(list);
  }
  for (const time of body.querySelectorAll("time")) {
    const line = time.closest("p, div, span") ?? time;
    if (beforeLead(line) && text(line).length <= SHORT * 3 && !line.querySelector("img, figure, video")) clutter.push(line);
  }
  for (const el of body.querySelectorAll("p")) {
    if (beforeLead(el) && /^by\s+\S/i.test(text(el)) && text(el).length <= SHORT) clutter.push(el);
  }
  for (const el of clutter) removeWithEmptyParents(el);
  return done();
}

/** Removes an element, and any wrappers that are left with nothing in them. */
function removeWithEmptyParents(el: Element) {
  let parent = el.parentElement;
  el.remove();
  while (parent && !text(parent) && !parent.querySelector("img, picture, video, audio, iframe")) {
    const next = parent.parentElement;
    parent.remove();
    parent = next;
  }
}

function text(el: Element): string {
  return (el.textContent ?? "").replace(/\s+/g, " ").trim();
}
