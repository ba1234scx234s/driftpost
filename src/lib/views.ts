import i18n from "../i18n";

/** What the post list shows: everything, today's or yesterday's posts, or one feed (by id). */
export type View = "all" | "today" | "yesterday" | number;

/** What the main area shows: a list of posts, the settings page or feeds to discover. */
export type Screen = View | "settings" | "discover";

/** The names of the lists that aren't a feed. */
export const VIEW_NAMES = {
  get all() {
    return i18n.t("views.all");
  },
  get today() {
    return i18n.t("views.today");
  },
  get yesterday() {
    return i18n.t("views.yesterday");
  },
};

/** Midnight at the start of today, in the reader's own time zone. */
export function startOfToday(now = new Date()): number {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

/** Midnight at the start of yesterday (not just 24 hours back, so daylight saving changes don't matter). */
export function startOfYesterday(now = new Date()): number {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).getTime();
}

/**
 * The published times a day view covers, from (inclusive) to (exclusive), or undefined for
 * "all" and feeds.
 */
export function dayRange(view: View, now = new Date()): [number, number] | undefined {
  if (view === "today") return [startOfToday(now), Infinity];
  if (view === "yesterday") return [startOfYesterday(now), startOfToday(now)];
  return undefined;
}
