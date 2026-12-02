// Turns whatever the user pasted (a feed URL, a site URL, or a bare domain) into a working feed.

import i18n from "../i18n";
import { looksLikeFeed, type ParsedFeed } from "./parse";
import { fetchViaProxy, FetchError, type ProxyResult } from "./proxy";

export interface DiscoveredFeed {
  url: string;
  feed: ParsedFeed;
  response: ProxyResult;
}

const FEED_TYPES = [
  "application/rss+xml",
  "application/atom+xml",
  "application/feed+json",
  "application/json",
  "application/rdf+xml",
];

const COMMON_PATHS = ["/feed", "/rss.xml", "/feed.xml", "/atom.xml", "/index.xml", "/rss", "/feed.json"];

export function normaliseInput(input: string): string {
  let raw = input.trim();
  if (!raw) throw new FetchError(i18n.t("errors.enterAddress"));
  if (raw.startsWith("feed:")) raw = raw.replace(/^feed:(\/\/)?/, "");
  if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new FetchError(i18n.t("errors.badAddress"));
  }
  // A single word ("asdfgh", "news") isn't a site anyone can reach.
  if (!url.hostname.includes(".")) throw new FetchError(i18n.t("errors.badAddress"));
  return url.toString();
}

export interface KnownFeed {
  id: number;
  title: string;
}

/**
 * Looks up a feed you already follow. `asSite` also matches a feed's website,
 * so pasting the homepage of a site you follow is caught too.
 */
export type FindKnown = (url: string, asSite: boolean) => Promise<KnownFeed | undefined>;

/**
 * Checks for a feed you already follow at every step (what you typed, where it
 * redirected, the feed links on the page, the final feed) so nothing is added twice.
 */
export async function discoverFeed(
  input: string,
  findKnown: FindKnown = async () => undefined,
): Promise<DiscoveredFeed> {
  const start = normaliseInput(input);
  await assertNotKnown([start], findKnown, true);
  const first = await fetchViaProxy(start);
  await assertNotKnown([first.finalUrl], findKnown, true);

  const direct = looksLikeFeed(first.text, first.finalUrl);
  if (direct) return { url: first.finalUrl, feed: direct, response: first };

  // An HTML page: look for <link rel="alternate"> feed links, then try common paths.
  const links = feedLinks(first.text, first.finalUrl);
  await assertNotKnown(links, findKnown, false);
  const candidates = [...links, ...COMMON_PATHS.map((p) => new URL(p, first.finalUrl).toString())];

  const found = await firstFeed(candidates);
  if (found) return found;

  // Last resort: feeds linked from the page itself, or from a "Feeds" or "RSS" page it links
  // to (The Conversation lists its feeds that way). The ones closest to the address you
  // gave come first, so theconversation.com/au finds the Australian edition's feed.
  const doc = parseHtml(first.text);
  let linked = doc ? feedAnchors(doc, first.finalUrl) : [];
  const feedsPage = doc && feedsPageLink(doc, first.finalUrl);
  if (!linked.length && feedsPage) {
    try {
      const page = await fetchViaProxy(feedsPage);
      const pageDoc = parseHtml(page.text);
      linked = [...feedLinks(page.text, page.finalUrl), ...(pageDoc ? feedAnchors(pageDoc, page.finalUrl) : [])];
    } catch {
      // no feeds page after all
    }
  }
  const ranked = unique(linked)
    .sort((a, b) => closeness(b, first.finalUrl) - closeness(a, first.finalUrl))
    .slice(0, 5);
  await assertNotKnown(ranked, findKnown, false);
  const fromLinks = await firstFeed(ranked);
  if (fromLinks) return fromLinks;
  throw new FetchError(i18n.t("errors.noFeedFound"));
}

async function firstFeed(candidates: string[]): Promise<DiscoveredFeed | undefined> {
  for (const candidate of unique(candidates)) {
    try {
      const res = await fetchViaProxy(candidate);
      const feed = looksLikeFeed(res.text, res.finalUrl);
      if (feed) return { url: res.finalUrl, feed, response: res };
    } catch {
      // try the next candidate
    }
  }
  return undefined;
}

function parseHtml(text: string): Document | undefined {
  return /<html|<body|<a\s/i.test(text) ? new DOMParser().parseFromString(text, "text/html") : undefined;
}

function anchors(doc: Document, base: string): { url: URL; text: string }[] {
  return Array.from(doc.querySelectorAll<HTMLAnchorElement>("a[href]")).flatMap((a) => {
    try {
      const url = new URL(a.getAttribute("href")!, base);
      return url.protocol.startsWith("http") ? [{ url, text: (a.textContent ?? "").trim() }] : [];
    } catch {
      return [];
    }
  });
}

/** Ordinary links on a page that point straight at a feed, on the same site. */
function feedAnchors(doc: Document, base: string): string[] {
  const host = new URL(base).hostname;
  return anchors(doc, base)
    .filter(({ url }) => url.hostname === host && /(\.(atom|rss)|\/(feed|rss)(\.xml)?|\/atom\.xml)\/?$/i.test(url.pathname))
    .map(({ url }) => url.toString());
}

/** A link to the site's page listing its feeds, like /au/feeds or /rss. */
function feedsPageLink(doc: Document, base: string): string | undefined {
  const host = new URL(base).hostname;
  const pages = anchors(doc, base).filter(
    ({ url, text }) =>
      url.hostname === host &&
      (/\/(feeds|rss-feeds|syndication)\/?$/i.test(url.pathname) || /^(rss|rss feeds|feeds)$/i.test(text)),
  );
  return pages.sort((a, b) => closeness(b.url.toString(), base) - closeness(a.url.toString(), base))[0]?.url.toString();
}

/** How many leading path segments two addresses share, minus a little for each extra one. */
function closeness(candidate: string, page: string): number {
  const a = new URL(candidate).pathname.split("/").filter(Boolean);
  const b = new URL(page).pathname.split("/").filter(Boolean);
  let shared = 0;
  while (shared < a.length && shared < b.length && a[shared] === b[shared]) shared++;
  return shared * 10 - a.length;
}

function feedLinks(html: string, base: string): string[] {
  if (!/<html|<head|<link/i.test(html)) return [];
  const doc = new DOMParser().parseFromString(html, "text/html");
  return Array.from(doc.querySelectorAll<HTMLLinkElement>('link[rel~="alternate"][href]'))
    .filter((l) => FEED_TYPES.includes((l.getAttribute("type") ?? "").toLowerCase().split(";")[0].trim()))
    .map((l) => {
      try {
        return new URL(l.getAttribute("href")!, base).toString();
      } catch {
        return "";
      }
    })
    .filter(Boolean);
}

export class AlreadyFollowingError extends Error {
  constructor(readonly feed: KnownFeed) {
    super(i18n.t("errors.alreadyFollowing", { title: feed.title }));
  }
}

async function assertNotKnown(urls: string[], findKnown: FindKnown, asSite: boolean) {
  for (const url of urls) {
    const known = await findKnown(url, asSite);
    if (known) throw new AlreadyFollowingError(known);
  }
}

function unique<T>(list: T[]): T[] {
  return [...new Set(list)];
}
