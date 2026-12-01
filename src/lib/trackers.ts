// Tracking pixels: invisible 1×1 pictures some feeds put in every post (The Conversation's
// counter.theconversation.com/…/count.gif, Feedburner, WordPress stats) so the site learns
// who read what, and when. Driftpost never loads them, and never uses one as a thumbnail.

const TRACKER_HOST = /^(counter|pixel|stats|track|tracking|analytics|beacon)\./i;
const TRACKER_PATH = /\/(count|counter|pixel|beacon|tracker|track|spacer|blank|1x1)\.(gif|png)$|\/~(r|ff)\//i;
const KNOWN_HOSTS = ["pixel.wp.com", "stats.wordpress.com", "feeds.feedburner.com"];

/** True for an address that's only there to count readers, or a picture sized 1×1 or smaller. */
export function isTrackingPixel(src: string | null | undefined, width?: string | null, height?: string | null): boolean {
  if (!src) return false;
  const tiny = (v: string | null | undefined) => v != null && v !== "" && Number.parseFloat(v) <= 1;
  if (tiny(width) && tiny(height)) return true;
  try {
    const url = new URL(src, "https://example.invalid");
    return TRACKER_HOST.test(url.hostname) || KNOWN_HOSTS.includes(url.hostname) || TRACKER_PATH.test(url.pathname);
  } catch {
    return false;
  }
}
