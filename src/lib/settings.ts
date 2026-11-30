// Reader preferences, stored locally in IndexedDB. Theme lives in next-themes (localStorage).

import { useLiveQuery } from "dexie-react-hooks";
import i18n from "../i18n";
import { db, type Item } from "./db";
import { detectTopics, type TopicId } from "./topics";

/** A built-in font id ("geist", "serif"…) or a Google font as "g:Family Name". See fonts.ts. */
export type FontId = string;

export const SIZES = {
  s: {
    label: "S",
    get name() {
      return i18n.t("sizes.s");
    },
    px: 14,
  },
  m: {
    label: "M",
    get name() {
      return i18n.t("sizes.m");
    },
    px: 16,
  },
  l: {
    label: "L",
    get name() {
      return i18n.t("sizes.l");
    },
    px: 18,
  },
  xl: {
    label: "XL",
    get name() {
      return i18n.t("sizes.xl");
    },
    px: 20,
  },
  xxl: {
    label: "XXL",
    get name() {
      return i18n.t("sizes.xxl");
    },
    px: 22,
  },
  xxxl: {
    label: "XXXL",
    get name() {
      return i18n.t("sizes.xxxl");
    },
    px: 24,
  },
} as const;
export type SizeId = keyof typeof SIZES;

/** At the largest text sizes the lists shorten each post's time ("2d"), to give the feed name room. */
export function shortPostTime(size: SizeId): boolean {
  return size === "xxl" || size === "xxxl";
}

/** The text size to use, in pixels. */
export function sizeOf(settings: Pick<Settings, "size">): number {
  return (SIZES[settings.size] ?? SIZES.m).px;
}

/** Space between lines in an article's body text (not titles or headings). */
export const LINE_HEIGHTS = {
  compact: {
    get label() {
      return i18n.t("lineHeights.compact");
    },
    value: 1.5,
  },
  default: {
    get label() {
      return i18n.t("lineHeights.default");
    },
    value: 1.75,
  },
  relaxed: {
    get label() {
      return i18n.t("lineHeights.relaxed");
    },
    value: 2,
  },
} as const;
export type LineHeightId = keyof typeof LINE_HEIGHTS | "custom";
export const CUSTOM_LINE_HEIGHT = { min: 1, max: 3, step: 0.05 } as const;

/** The line height to use, as a multiple of the text size. */
export function lineHeightOf(settings: Pick<Settings, "lineHeight" | "customLineHeight">): number {
  if (settings.lineHeight === "custom") return settings.customLineHeight;
  return (LINE_HEIGHTS[settings.lineHeight] ?? LINE_HEIGHTS.default).value;
}

export interface Settings {
  font: FontId;
  size: SizeId;
  /** Line height of an article's body text. */
  lineHeight: LineHeightId;
  /** Used when lineHeight is "custom". */
  customLineHeight: number;
  /** Posts whose title contains one of these words are hidden. */
  keywords: string[];
  /** Posts about these topics are hidden (see topics.ts). */
  hiddenTopics: TopicId[];
  /** Posts with one of these feed tags are hidden. Matched on the whole tag, any case. */
  hiddenTags: string[];
  /** Only show unread posts in lists. */
  hideRead: boolean;
  /** Mark posts read when they scroll up past the top of the list. */
  markReadOnScroll: boolean;
  /** What sits next to each title in lists: the post's picture, the feed's icon, or nothing. */
  thumbnails: Thumbnails;
  /** Show the short description under each title in lists. */
  showSummaries: boolean;
  /** Unread dots take the main colour of each feed's icon. */
  colorDots: boolean;
  /** How an article opens: in Driftpost's reader column, or the website in a new browser tab. */
  openIn: OpenIn;
  /**
   * Move the sidebar into the menu while an article is open, so the list and the article
   * share the screen. Not set means automatic: on for tablets, off for wider screens.
   */
  hideSidebarWhenReading?: boolean;
  /** Show the pictures in articles. They load from the sites that publish them. */
  loadImages: boolean;
  /** Every 30 days, ask to download a backup. */
  backupReminder: boolean;
  /** When a backup was last downloaded (ms since 1970). */
  lastBackupAt?: number;
  /** When a Ko-fi link was last followed (ms since 1970). The caught-up prompt stays away for 180 days. */
  kofiFollowedAt?: number;
  /** "Later" on the backup reminder: don't ask again before this time. */
  backupSnoozedUntil?: number;
}

export const THUMBNAILS = {
  image: {
    get label() {
      return i18n.t("thumbnails.image.label");
    },
    get hint() {
      return i18n.t("thumbnails.image.hint");
    },
  },
  icon: {
    get label() {
      return i18n.t("thumbnails.icon.label");
    },
    get hint() {
      return i18n.t("thumbnails.icon.hint");
    },
  },
  none: {
    get label() {
      return i18n.t("thumbnails.none.label");
    },
    get hint() {
      return i18n.t("thumbnails.none.hint");
    },
  },
} as const;
export type Thumbnails = keyof typeof THUMBNAILS;

export const OPEN_IN = {
  reader: {
    get label() {
      return i18n.t("openIn.reader.label");
    },
    get hint() {
      return i18n.t("openIn.reader.hint");
    },
  },
  tab: {
    get label() {
      return i18n.t("openIn.tab.label");
    },
    get hint() {
      return i18n.t("openIn.tab.hint");
    },
  },
} as const;
export type OpenIn = keyof typeof OPEN_IN;

export const DEFAULT_SETTINGS: Settings = {
  font: "geist",
  size: "m",
  lineHeight: "default",
  customLineHeight: 1.75,
  keywords: [],
  hiddenTopics: [],
  hiddenTags: [],
  hideRead: true,
  markReadOnScroll: true,
  thumbnails: "image",
  showSummaries: true,
  colorDots: true,
  openIn: "reader",
  loadImages: true,
  backupReminder: true,
};

const KEY = "prefs";
/**
 * Bumped when a default changes for everyone. Saved prefs from an older version drop the
 * values that were only ever the old default (v2: "Hide read posts" became on by default).
 */
const PREFS_VERSION = 2;

function load(
  value: (Partial<Settings> & { v?: number; showThumbnails?: boolean }) | undefined,
): Settings {
  const saved = { ...value };
  // "Show thumbnails" was an on/off switch before the three choices.
  if (saved.showThumbnails === false && !saved.thumbnails) saved.thumbnails = "none";
  delete saved.showThumbnails;
  if (!(String(saved.thumbnails) in THUMBNAILS)) delete saved.thumbnails;
  // A custom text size existed briefly; anything that isn't a preset goes back to the default.
  if (saved.size !== undefined && !(saved.size in SIZES)) delete saved.size;
  delete (saved as { customSize?: number }).customSize;
  if ((saved.v ?? 1) < 2) delete saved.hideRead;
  // These fonts used to come from Google Fonts and are now built in, so Google isn't contacted.
  const builtIn: Record<string, string> = { "g:Atkinson Hyperlegible": "atkinson", "g:Inter": "inter", "g:IBM Plex Sans": "plex" };
  if (saved.font && saved.font in builtIn) saved.font = builtIn[saved.font];
  delete saved.v;
  return { ...DEFAULT_SETTINGS, ...saved };
}

export function useSettings(): Settings {
  const row = useLiveQuery(() => db.settings.get(KEY), []);
  const settings = load(row?.value);
  // An "in-app browser" option existed briefly; anything unknown falls back to the reader.
  if (!(settings.openIn in OPEN_IN)) settings.openIn = "reader";
  return settings;
}

export async function updateSettings(changes: Partial<Settings>): Promise<void> {
  await db.transaction("rw", db.settings, async () => {
    const current = load((await db.settings.get(KEY))?.value);
    await db.settings.put({ key: KEY, value: { ...current, ...changes, v: PREFS_VERSION } });
  });
}

export async function getSettings(): Promise<Settings> {
  return load((await db.settings.get(KEY))?.value);
}

/** Cleans up a typed keyword: trims and collapses spaces. Empty means "ignore". */
export function normaliseKeyword(raw: string): string {
  return raw.trim().replace(/\s+/g, " ");
}

/**
 * Builds a title test for the keyword filter. Whole words only and case-insensitive,
 * so "AI" hides "New AI model" but not "Maintain".
 */
export function makeTitleFilter(keywords: string[]): (title: string) => boolean {
  const words = keywords.map(normaliseKeyword).filter(Boolean);
  if (!words.length) return () => false;
  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${escaped.join("|")})(?![\\p{L}\\p{N}])`, "iu");
  return (title) => re.test(title);
}

/** The post fields the filters look at. */
export type FilterablePost = Pick<Item, "title" | "categories" | "link">;

/**
 * One check for everything Filters hides: keyword matches in the title and hidden topics.
 * Returns true when the post should be hidden.
 */
export function makePostFilter(
  keywords: string[],
  hiddenTopics: TopicId[],
  hiddenTags: string[] = [],
): (post: FilterablePost) => boolean {
  const titleHidden = makeTitleFilter(keywords);
  const topics = new Set(hiddenTopics);
  const tags = new Set(hiddenTags.map((t) => t.toLowerCase()));
  return (post) =>
    titleHidden(post.title) ||
    (tags.size > 0 && !!post.categories?.some((c) => tags.has(c.toLowerCase()))) ||
    (topics.size > 0 && detectTopics(post).some((t) => topics.has(t)));
}

/** Adds a feed tag to the hidden list. Returns false when it was already there. */
export async function hideTag(tag: string): Promise<boolean> {
  const { hiddenTags } = await getSettings();
  if (hiddenTags.some((t) => t.toLowerCase() === tag.toLowerCase())) return false;
  await updateSettings({ hiddenTags: [...hiddenTags, tag] });
  return true;
}

export async function unhideTag(tag: string): Promise<void> {
  const { hiddenTags } = await getSettings();
  await updateSettings({ hiddenTags: hiddenTags.filter((t) => t.toLowerCase() !== tag.toLowerCase()) });
}

export async function setTopicHidden(topic: TopicId, hidden: boolean): Promise<void> {
  const { hiddenTopics } = await getSettings();
  const next = hidden ? [...new Set([...hiddenTopics, topic])] : hiddenTopics.filter((t) => t !== topic);
  await updateSettings({ hiddenTopics: next });
}
