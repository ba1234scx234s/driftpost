// Cross-posts: the same article in more than one followed feed (ABC's "Top Stories" and
// "Victoria", say). The first one stored is the original; later ones are copies. Copies stay
// in their own feed but are left out of All, Today and Yesterday, and reading any one of
// them reads them all.

import { db, type Item } from "./db";
import { feedKey } from "./url";

const DAY = 24 * 60 * 60 * 1000;
/** Same title in another feed counts as a copy only if published this close together. */
const TITLE_WINDOW = 2 * DAY;
/** Shorter titles ("Letters", "Morning briefing") are too likely to repeat by chance. */
const MIN_TITLE_LENGTH = 20;

/** The key that ties copies together: the article's address, ignoring tracking parameters. */
export function copyKey(link: string | undefined): string | undefined {
  return link ? feedKey(link) : undefined;
}

function titleKey(title: string): string | undefined {
  const t = title.trim().replace(/\s+/g, " ").toLowerCase();
  return t.length >= MIN_TITLE_LENGTH ? t : undefined;
}

type New = Omit<Item, "id">;

/**
 * Marks which of a feed's new posts are copies of posts already stored from other feeds.
 * A copy takes the original's key and read status. Call inside a transaction on db.items.
 */
export async function markNewCopies(
  feedId: number,
  fresh: New[],
): Promise<void> {
  if (!fresh.length) return;
  const keys = [
    ...new Set(fresh.map((it) => it.dupKey).filter((k): k is string => !!k)),
  ];
  const byKey = new Map<string, Item>();
  for (const it of await db.items.where("dupKey").anyOf(keys).toArray()) {
    if (it.feedId !== feedId && !it.copy) byKey.set(it.dupKey!, it);
  }

  // Titles: only look at posts from around the same time.
  const times = fresh.map((it) => it.published);
  const nearby = await db.items
    .where("published")
    .between(
      Math.min(...times) - TITLE_WINDOW,
      Math.max(...times) + TITLE_WINDOW,
      true,
      true,
    )
    .filter((it) => it.feedId !== feedId && !it.copy && !!it.dupKey)
    .toArray();
  const byTitle = new Map<string, Item[]>();
  for (const it of nearby) {
    const t = titleKey(it.title);
    if (t) byTitle.set(t, [...(byTitle.get(t) ?? []), it]);
  }

  for (const it of fresh) {
    const t = titleKey(it.title);
    const original =
      (it.dupKey && byKey.get(it.dupKey)) ||
      (t &&
        byTitle
          .get(t)
          ?.find((o) => Math.abs(o.published - it.published) <= TITLE_WINDOW));
    if (!original) continue;
    it.copy = 1;
    it.dupKey = original.dupKey;
    it.read = original.read;
  }
}

/**
 * Works out copies for posts stored before Driftpost looked for them (or restored from an
 * older backup). Returns the changes to make, oldest post first wins.
 */
export function findCopies(
  items: Item[],
): { key: number; changes: Partial<Item> }[] {
  const sorted = [...items].sort((a, b) => a.id - b.id);
  const byKey = new Map<string, Item>();
  const byTitle = new Map<string, Item[]>();
  const changes: { key: number; changes: Partial<Item> }[] = [];

  for (const it of sorted) {
    let dupKey = it.dupKey ?? copyKey(it.link);
    const t = titleKey(it.title);
    const original =
      (dupKey && byKey.get(dupKey)) ||
      (t &&
        byTitle
          .get(t)
          ?.find((o) => Math.abs(o.published - it.published) <= TITLE_WINDOW));

    if (original && original.feedId !== it.feedId) {
      dupKey = original.dupKey;
      if (!it.copy || it.dupKey !== dupKey)
        changes.push({ key: it.id, changes: { dupKey, copy: 1 } });
      continue;
    }
    if (dupKey !== it.dupKey || it.copy)
      changes.push({ key: it.id, changes: { dupKey, copy: undefined } });
    if (!dupKey) continue;
    const seen = { ...it, dupKey, copy: undefined };
    if (!byKey.has(dupKey)) byKey.set(dupKey, seen);
    if (t) byTitle.set(t, [...(byTitle.get(t) ?? []), seen]);
  }
  return changes;
}

/** Recomputes copies across everything stored. */
export async function markAllCopies(): Promise<void> {
  await db.transaction("rw", db.items, async () => {
    const changes = findCopies(await db.items.toArray());
    if (changes.length) await db.items.bulkUpdate(changes);
  });
}

/** The given posts plus every copy of them, in any feed. */
export async function withCopies(ids: number[]): Promise<number[]> {
  const items = (await db.items.bulkGet(ids)).filter((it): it is Item => !!it);
  const keys = [
    ...new Set(items.map((it) => it.dupKey).filter((k): k is string => !!k)),
  ];
  if (!keys.length) return ids;
  const related = (await db.items
    .where("dupKey")
    .anyOf(keys)
    .primaryKeys()) as number[];
  return [...new Set([...ids, ...related])];
}

/** Marks posts, and all their copies, read or unread. Returns every id it changed. */
export async function setRead(ids: number[], read: 0 | 1): Promise<number[]> {
  return db.transaction("rw", db.items, async () => {
    const all = await withCopies(ids);
    await db.items.bulkUpdate(all.map((key) => ({ key, changes: { read } })));
    return all;
  });
}

/**
 * After posts are deleted (unfollowing a feed, or tidying old ones), a copy whose original
 * went with them takes its place, so the article doesn't vanish from All.
 */
export async function promoteCopies(keys: string[]): Promise<void> {
  if (!keys.length) return;
  const left = await db.items.where("dupKey").anyOf(keys).toArray();
  const groups = new Map<string, Item[]>();
  for (const it of left)
    groups.set(it.dupKey!, [...(groups.get(it.dupKey!) ?? []), it]);
  const promote = [...groups.values()]
    .filter((g) => g.every((it) => it.copy))
    .map((g) => g.reduce((a, b) => (a.id < b.id ? a : b)).id);
  if (promote.length)
    await db.items.bulkUpdate(
      promote.map((key) => ({ key, changes: { copy: undefined } })),
    );
}
