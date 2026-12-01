import Dexie, { type EntityTable } from "dexie";
import { findCopies } from "./copies";
import { isTrackingPixel } from "./trackers";

export interface Feed {
  id: number;
  url: string;
  title: string;
  siteUrl?: string;
  /** The address it was followed from (typed, or picked in Discover), before any redirect. */
  sourceUrl?: string;
  /** True once you rename the feed, so refreshes keep your title. */
  renamed?: boolean;
  /** Folder name from an OPML import; folders get their own UI in a later milestone. */
  folder?: string;
  etag?: string;
  lastModified?: string;
  lastFetched?: number;
  lastError?: string;
  /** When this feed is next due a refresh (see nextFetchFor in feeds.ts). */
  nextFetch?: number;
  /** The feed's own <ttl>, in minutes. */
  ttlMinutes?: number;
  /** Refreshes that failed in a row: each one waits longer before trying again. */
  failures?: number;
  addedAt: number;
  /** Place in the sidebar once you drag feeds into your own order; unset feeds follow, oldest first. */
  position?: number;
}

export interface Item {
  id: number;
  feedId: number;
  guid: string;
  title: string;
  link?: string;
  author?: string;
  /** Publish time, or the time we first saw it when the feed gives no date. */
  published: number;
  summary?: string;
  content?: string;
  /** The feed's own labels for the post ("Sport", "AFL"…). */
  categories?: string[];
  /** Full article text pulled from the web page, when the feed only had a summary. */
  fullContent?: string;
  image?: string;
  /** 1 once the article page was checked for a preview image (see preview-image.ts). */
  imageChecked?: 1;
  /** 0 or 1: IndexedDB can't index booleans. */
  read: 0 | 1;
  starred: 0 | 1;
  addedAt: number;
  /** Ties together the same article posted in several feeds (see copies.ts). */
  dupKey?: string;
  /** 1 when another feed had this article first: it's left out of All, Today and Yesterday. */
  copy?: 1;
}

export interface SettingRow {
  key: string;
  value: any;
}

export const db = new Dexie("driftpost") as Dexie & {
  feeds: EntityTable<Feed, "id">;
  items: EntityTable<Item, "id">;
  settings: EntityTable<SettingRow, "key">;
};

db.version(1).stores({
  feeds: "++id, &url, addedAt",
  items: "++id, feedId, &[feedId+guid], published, [feedId+published], read, starred",
});

db.version(2).stores({
  settings: "key",
});

// Tags (categories) started being kept in version 3. Forget each feed's "not modified"
// markers once, so the next refresh downloads every feed in full and tags existing posts.
db.version(3)
  .stores({})
  .upgrade((tx) =>
    tx
      .table("feeds")
      .toCollection()
      .modify((f) => {
        delete f.etag;
        delete f.lastModified;
        f.lastFetched = 0;
      }),
  );

// Cross-posts (copies.ts) started being tracked in version 4: find them in what's stored.
db.version(4)
  .stores({
    items: "++id, feedId, &[feedId+guid], published, [feedId+published], read, starred, dupKey",
  })
  .upgrade(async (tx) => {
    const items = tx.table<Item, number>("items");
    const changes = findCopies(await items.toArray());
    if (changes.length) await items.bulkUpdate(changes);
  });

// Posts saved with a tracking pixel as their picture (The Conversation's count.gif) lose it,
// so the list shows the feed's icon and opening the post can find the article's real picture.
db.version(5)
  .stores({})
  .upgrade(async (tx) => {
    await tx
      .table<Item, number>("items")
      .filter((it) => isTrackingPixel(it.image))
      .modify((it) => {
        delete it.image;
        delete it.imageChecked;
      });
  });

/** Ask the browser not to clear our data under storage pressure. */
export async function requestPersistence(): Promise<void> {
  try {
    if (navigator.storage?.persist && !(await navigator.storage.persisted())) {
      await navigator.storage.persist();
    }
  } catch {
    // not supported; nothing to do
  }
}
