// A short calm line under "You're all caught up", picked at random each time the end of a
// list shows. Written for Driftpost; nothing is fetched.

import i18n from "../i18n";
import type en from "../locales/en.json";

/** How many sayings there are: keys calm.0 to calm.14 in the language files. */
const LINE_COUNT = 15;

const LAST_KEY = "driftpost:calm-line";

/** A calm line, never the same as the one shown last time. */
export function pickCalmLine(): string {
  let last = -1;
  try {
    last = Number(localStorage.getItem(LAST_KEY) ?? -1);
  } catch {
    // Private windows can refuse storage; a repeat now and then is fine.
  }
  let i = Math.floor(Math.random() * LINE_COUNT);
  if (i === last) i = (i + 1) % LINE_COUNT;
  try {
    localStorage.setItem(LAST_KEY, String(i));
  } catch {
    // As above.
  }
  return i18n.t(`calm.${i}` as `calm.${keyof typeof en.calm}`);
}
