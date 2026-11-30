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
    throw new FetchError(
      status === 404 ? i18n.t("errors.notFound404") : i18n.t("errors.siteError", { status }),
    );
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
