import i18n from "../i18n";

const rtf = () => new Intl.RelativeTimeFormat(i18n.language, { numeric: "auto" });

/**
 * "2 days ago", or with short set "2d" (for the largest text sizes, where space is tight).
 * Anything older than a week is a date either way.
 */
export function relativeTime(ms: number, now = Date.now(), short = false): string {
  const diff = (ms - now) / 1000;
  const abs = Math.abs(diff);
  if (abs < 60) return i18n.t(short ? "time.nowShort" : "time.justNow");
  if (abs < 3600) return short ? i18n.t("time.minutesShort", { count: Math.round(abs / 60) }) : rtf().format(Math.round(diff / 60), "minute");
  if (abs < 86400) return short ? i18n.t("time.hoursShort", { count: Math.round(abs / 3600) }) : rtf().format(Math.round(diff / 3600), "hour");
  if (abs < 86400 * 7) return short ? i18n.t("time.daysShort", { count: Math.round(abs / 86400) }) : rtf().format(Math.round(diff / 86400), "day");
  return new Date(ms).toLocaleDateString(i18n.language, {
    day: "numeric",
    month: "short",
    year: new Date(ms).getFullYear() === new Date(now).getFullYear() ? undefined : "numeric",
  });
}

/** "today", "1 day ago", "29 days ago": counted in whole days, for the last backup. */
export function daysAgo(ms: number, now = Date.now()): string {
  const days = Math.floor((now - ms) / 86400_000);
  if (days < 1) return i18n.t("time.today");
  return i18n.t("time.daysAgo", { count: days });
}

/** The date in your own time zone as YYYY-MM-DD, for file names (toISOString would give UTC's). */
export function localDate(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
