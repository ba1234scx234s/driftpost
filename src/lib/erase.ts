// Deletes everything Driftpost keeps in this browser: the database (feeds, posts, read
// status, settings and filters) and the small things kept in localStorage (theme, icon
// colours, the Ko-fi count, the last calm saying). Driftpost keeps nothing about you on its
// server, so after this there's nothing left anywhere.

import { db } from "./db";

export async function deleteAllData(): Promise<void> {
  // Closes this tab's connection and deletes the database; other open Driftpost tabs close theirs.
  await db.delete();
  try {
    localStorage.clear();
    sessionStorage.clear();
  } catch {
    // storage unavailable: nothing was kept there
  }
  if ("caches" in window) {
    for (const name of await caches.keys()) await caches.delete(name);
  }
}
