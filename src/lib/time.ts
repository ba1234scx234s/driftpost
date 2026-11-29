const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });

/**
 * "2 days ago", or with short set "2d" (for the largest text sizes, where space is tight).
 * Anything older than a week is a date either way.
 */
export function relativeTime(ms: number, now = Date.now(), short = false): string {
  const diff = (ms - now) / 1000;
  const abs = Math.abs(diff);
  if (abs < 60) return short ? "now" : "just now";
  if (abs < 3600) return short ? `${Math.round(abs / 60)}m` : rtf.format(Math.round(diff / 60), "minute");
  if (abs < 86400) return short ? `${Math.round(abs / 3600)}h` : rtf.format(Math.round(diff / 3600), "hour");
  if (abs < 86400 * 7) return short ? `${Math.round(abs / 86400)}d` : rtf.format(Math.round(diff / 86400), "day");
  return new Date(ms).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: new Date(ms).getFullYear() === new Date(now).getFullYear() ? undefined : "numeric",
  });
}

/** "today", "1 day ago", "29 days ago": counted in whole days, for the last backup. */
export function daysAgo(ms: number, now = Date.now()): string {
  const days = Math.floor((now - ms) / 86400_000);
  if (days < 1) return "today";
  return days === 1 ? "1 day ago" : `${days} days ago`;
}
