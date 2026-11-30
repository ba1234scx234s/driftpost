// YouTube videos in feeds: their pages have no article text, so the reader shows the video's
// still and description, with a link to watch it on YouTube.

/** The video id in a YouTube link (watch, shorts, live or youtu.be), or undefined. */
export function youTubeId(link: string | undefined): string | undefined {
  if (!link) return undefined;
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return undefined;
  }
  const host = url.hostname.replace(/^(www|m|music)\./, "");
  let id: string | null | undefined;
  if (host === "youtu.be") id = url.pathname.split("/")[1];
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const [, first, second] = url.pathname.split("/");
    id = first === "watch" ? url.searchParams.get("v") : ["shorts", "live", "embed"].includes(first) ? second : undefined;
  }
  return id && /^[\w-]{11}$/.test(id) ? id : undefined;
}

/** The video's still, for when the feed doesn't name one. */
export function youTubeThumbnail(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/**
 * YouTube's 4:3 stills (default, hqdefault, sddefault) have black bars baked in above and below
 * the video. Its mqdefault still is a true 16:9 crop, so list thumbnails use that instead.
 */
export function withoutLetterbox(image: string): string {
  return image.replace(/^(https:\/\/i\d?\.ytimg\.com\/vi(?:_webp)?\/[\w-]{11}\/)(?:hq|sd)?default(\.\w+)$/, "$1mqdefault$2");
}
