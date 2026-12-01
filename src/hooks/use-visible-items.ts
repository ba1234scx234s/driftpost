import { useMemo } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type Item } from "@/lib/db";
import { makePostFilter, useSettings } from "@/lib/settings";
import { dayRange, startOfToday, type View } from "@/lib/views";

const PAGE = 200;

/**
 * The posts a list shows, newest first, after the keyword filter and "hide read posts".
 * `keepIds` are posts read while this list is open: they stay visible until you leave it.
 * Returns undefined while loading.
 */
export function useVisibleItems(view: View, keepIds: ReadonlySet<number>): Item[] | undefined {
  // Changes at midnight, so the day lists move on.
  const today = startOfToday();
  const { keywords, hiddenTopics, hiddenTags, hideRead } = useSettings();
  const hidden = useMemo(
    () => makePostFilter(keywords, hiddenTopics, hiddenTags),
    [keywords, hiddenTopics, hiddenTags],
  );

  return useLiveQuery(() => {
    const range = dayRange(view);
    const base =
      view === "all"
        ? db.items.orderBy("published").reverse()
        : range
          ? db.items.where("published").between(range[0], range[1], true, false).reverse()
          : db.items
              .where("[feedId+published]")
              .between([view, -Infinity], [view, Infinity])
              .reverse();
    return base
      // Posts opened in this list stay put, even if a new filter or "hide read" would hide them,
      // so stepping through with the arrow keys keeps working.
      // All, Today and Yesterday show a cross-posted article once; its feed still has every copy.
      .filter(
        (it) =>
          (typeof view === "number" || !it.copy) &&
          (keepIds.has(it.id) || (!hidden(it) && (!hideRead || !it.read))),
      )
      .limit(PAGE)
      .toArray();
  }, [view, today, hidden, hideRead, keepIds]);
}
