// Client side of the Worker's /api/fetch proxy.

import i18n from "../i18n";

export interface ProxyResult {
  status: number;
  notModified: boolean;
  text: string;
  contentType: string;
  finalUrl: string;
  etag?: string;
  lastModified?: string;
}

export class FetchError extends Error {
  /** True when the browser couldn't reach our own server, so the feed isn't to blame. */
  offline = false;
}

export async function fetchViaProxy(
  url: string,
  opts: { etag?: string; lastModified?: string } = {},
): Promise<ProxyResult> {
  const headers: Record<string, string> = {};
  if (opts.etag) headers["X-If-None-Match"] = opts.etag;
  if (opts.lastModified) headers["X-If-Modified-Since"] = opts.lastModified;

  let res: Response;
  try {
    res = await fetch(`/api/fetch?url=${encodeURIComponent(url)}`, { headers });
  } catch {
    const error = new FetchError(i18n.t("errors.offline"));
    error.offline = true;
    throw error;
  }
  if (!res.ok) throw new FetchError((await res.text()) || i18n.t("errors.requestFailed", { status: res.status }));

  const status = Number(res.headers.get("X-Upstream-Status") ?? 0);
  if (status === 304) {
    return { status, notModified: true, text: "", contentType: "", finalUrl: url };
  }
  if (status >= 400 || status === 0) {
    // Cloudflare answers for sites that don't exist itself, with "error code: 1016" and the like.
    const code = Number((await res.text()).match(/^error code: (\d+)/)?.[1] ?? 0);
    throw new FetchError(siteErrorMessage(status, code));
  }

  return {
    status,
    notModified: false,
    text: await res.text(),
    contentType: res.headers.get("X-Content-Type") ?? "",
    finalUrl: res.headers.get("X-Final-Url") ?? url,
    etag: res.headers.get("X-ETag") ?? undefined,
    lastModified: res.headers.get("X-Last-Modified") ?? undefined,
  };
}

/** Says why a site turned Driftpost away, in words a reader can act on. */
function siteErrorMessage(status: number, cloudflareCode = 0): string {
  // No such site (1016: its name doesn't lead anywhere; 1001, 1003: not a real address).
  if ([1001, 1003, 1016].includes(cloudflareCode)) return i18n.t("errors.noSuchSite");
  // Refused outright: many sites block feed readers, or Cloudflare Workers, which Driftpost runs on.
  if (status === 401 || status === 403 || status === 451) return i18n.t("errors.siteBlocked", { status });
  if (status === 404 || status === 410) return i18n.t("errors.notFound", { status });
  if (status === 429) return i18n.t("errors.siteBusy", { status });
  // 5xx, including Cloudflare's own 52x codes for a site that gave a broken answer.
  if (status >= 500) return i18n.t("errors.siteDown", { status });
  return i18n.t("errors.siteError", { status });
}
