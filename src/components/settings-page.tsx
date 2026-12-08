import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useTheme } from "next-themes";
import { Trans, useTranslation } from "react-i18next";
import i18n from "@/i18n";
import { ArchiveIcon, ArrowDownUpIcon, BookOpenIcon, CircleHelpIcon, ExternalLinkIcon, EyeIcon, EyeOffIcon, FilterIcon, InfoIcon, Rows3Icon, MonitorIcon, MoonIcon, PaletteIcon, PlusIcon, ShieldIcon, SunIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TOPIC_IDS, TOPICS, type TopicId } from "@/lib/topics";
import { BackupSection } from "@/components/backup-section";
import { OpmlSection } from "@/components/opml-section";
import { DeleteDataSection } from "@/components/delete-data-section";
import { Acknowledgement } from "@/components/acknowledgement";
import { KofiButton } from "@/components/kofi-note";
import { FontPicker } from "@/components/font-picker";
import { ListItemPreview } from "@/components/item-list";
import { useIsMobile, useIsTablet } from "@/hooks/use-is-mobile";
import {
  normaliseKeyword,
  OPEN_IN,
  unhideTag,
  SIZES,
  THUMBNAILS,
  type Thumbnails,
  LINE_HEIGHTS,
  CUSTOM_LINE_HEIGHT,
  type LineHeightId,
  updateSettings,
  useSettings,
  type SizeId,
} from "@/lib/settings";

/** The parts of Configure, in the order the side nav lists them. */
export const SETTINGS_SECTIONS = [
  {
    id: "appearance",
    get label() {
      return i18n.t("settings.appearance.title");
    },
    icon: PaletteIcon,
  },
  {
    id: "article-list",
    get label() {
      return i18n.t("settings.articleList.title");
    },
    icon: Rows3Icon,
  },
  {
    id: "reading",
    get label() {
      return i18n.t("settings.reading.title");
    },
    icon: BookOpenIcon,
  },
  {
    id: "filters",
    get label() {
      return i18n.t("settings.filters.title");
    },
    icon: FilterIcon,
  },
  {
    id: "import-export",
    get label() {
      return i18n.t("settings.importExport.title");
    },
    icon: ArrowDownUpIcon,
  },
  {
    id: "backup",
    get label() {
      return i18n.t("settings.backup.title");
    },
    icon: ArchiveIcon,
  },
  {
    id: "privacy",
    get label() {
      return i18n.t("settings.privacy.title");
    },
    icon: ShieldIcon,
  },
  {
    id: "faq",
    get label() {
      return i18n.t("settings.faq.title");
    },
    icon: CircleHelpIcon,
  },
  {
    id: "about",
    get label() {
      return i18n.t("settings.about.title");
    },
    icon: InfoIcon,
  },
] as const;
export type SettingsSectionId = (typeof SETTINGS_SECTIONS)[number]["id"];

let lastJump = 0;

/**
 * Configure as one long page. On wider screens a nav beside it jumps to each part and
 * highlights the one you're reading; phones just scroll.
 */
export function SettingsPage({ jump }: { jump?: { section: SettingsSectionId; n: number } }) {
  const { t } = useTranslation();
  const settings = useSettings();
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  const content: Record<SettingsSectionId, ReactNode> = {
    "appearance": (
      <Section title={t("settings.appearance.title")}>
        <Row label={t("settings.appearance.theme")} htmlFor="theme" wide>
          <ThemePicker />
        </Row>
        <FontPicker font={settings.font} />
        <Row label={t("settings.appearance.textSize.label")} htmlFor="size" hint={t("settings.appearance.textSize.hint")} wide>
          <ToggleGroup
            id="size"
            type="single"
            variant="outline"
            value={settings.size}
            onValueChange={(size) => size && void updateSettings({ size: size as SizeId })}
          >
            {Object.entries(SIZES).map(([id, s]) => (
              <ToggleGroupItem key={id} value={id} aria-label={s.name} className="px-3">
                {s.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </Row>
      </Section>
    ),
    "article-list": (
      <Section title={t("settings.articleList.title")}>
        <Row
          label={t("settings.articleList.hideRead.label")}
          htmlFor="hide-read"
          hint={t("settings.articleList.hideRead.hint")}
        >
          <Switch
            id="hide-read"
            checked={settings.hideRead}
            onCheckedChange={(hideRead) => void updateSettings({ hideRead })}
          />
        </Row>
        <Row
          label={t("settings.articleList.readOnScroll.label")}
          htmlFor="read-on-scroll"
          hint={t("settings.articleList.readOnScroll.hint")}
        >
          <Switch
            id="read-on-scroll"
            checked={settings.markReadOnScroll}
            onCheckedChange={(markReadOnScroll) => void updateSettings({ markReadOnScroll })}
          />
        </Row>
        <Row
          label={t("settings.articleList.colorDots.label")}
          htmlFor="color-dots"
          hint={t("settings.articleList.colorDots.hint")}
        >
          <Switch
            id="color-dots"
            checked={settings.colorDots}
            onCheckedChange={(colorDots) => void updateSettings({ colorDots })}
          />
        </Row>
        <Row label={t("settings.articleList.descriptions.label")}
          htmlFor="summaries"
          hint={t("settings.articleList.descriptions.hint")}>
          <Switch
            id="summaries"
            checked={settings.showSummaries}
            onCheckedChange={(showSummaries) => void updateSettings({ showSummaries })}
          />
        </Row>
        <Row label={t("settings.articleList.thumbnails")} htmlFor="thumbnails" hint={THUMBNAILS[settings.thumbnails].hint} wide>
          <ToggleGroup
            id="thumbnails"
            type="single"
            variant="outline"
            value={settings.thumbnails}
            onValueChange={(thumbnails) => thumbnails && void updateSettings({ thumbnails: thumbnails as Thumbnails })}
          >
            {Object.entries(THUMBNAILS).map(([id, thumb]) => (
              <ToggleGroupItem key={id} value={id} className="px-3">
                {thumb.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </Row>
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-xs">{t("settings.preview")}</p>
          <ListItemPreview />
        </div>
      </Section>
    ),
    "reading": (
      <Section title={t("settings.reading.title")}>
        <Row
          label={t("settings.reading.openInApp")}
          htmlFor="open-in"
          hint={settings.openIn === "reader" ? OPEN_IN.reader.hint : OPEN_IN.tab.hint}
        >
          <Switch
            id="open-in"
            checked={settings.openIn === "reader"}
            onCheckedChange={(inApp) => void updateSettings({ openIn: inApp ? "reader" : "tab" })}
          />
        </Row>
        {!isMobile && (
          <Row
            label={t("settings.reading.hideSidebar.label")}
            htmlFor="hide-sidebar"
            hint={t("settings.reading.hideSidebar.hint")}
          >
            <Switch
              id="hide-sidebar"
              checked={settings.hideSidebarWhenReading ?? isTablet}
              onCheckedChange={(hideSidebarWhenReading) => void updateSettings({ hideSidebarWhenReading })}
            />
          </Row>
        )}
        <Row
          label={t("settings.reading.loadPictures.label")}
          htmlFor="load-images"
          hint={t("settings.reading.loadPictures.hint")}
        >
          <Switch
            id="load-images"
            checked={settings.loadImages}
            onCheckedChange={(loadImages) => void updateSettings({ loadImages })}
          />
        </Row>
        <LineHeightPicker lineHeight={settings.lineHeight} custom={settings.customLineHeight} />
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-xs">{t("settings.preview")}</p>
          {/* Set like an article's body text, so the line height shows as it will when reading. */}
          <div inert aria-label={t("settings.reading.previewLabel")} className="bg-muted/50 rounded-lg border px-4 py-3">
            <p className="prose prose-neutral dark:prose-invert max-w-none leading-(--article-leading)">
              {t("settings.reading.sample")}
            </p>
          </div>
        </div>
      </Section>
    ),
    "filters": (
      <Section
        title={t("settings.filters.title")}
        description={t("settings.filters.description")}
      >
        <TopicFilters hidden={settings.hiddenTopics} />
        {settings.hiddenTags.length > 0 && <HiddenTags tags={settings.hiddenTags} />}
        <div className="flex flex-col gap-2">
          <Label htmlFor="keyword">{t("settings.filters.words.label")}</Label>
          <p className="text-muted-foreground -mt-1 text-xs">{t("settings.filters.words.hint")}</p>
          <KeywordFilters keywords={settings.keywords} />
        </div>
      </Section>
    ),
    "import-export": (
      <Section
        id="import-export"
        title={t("settings.importExport.title")}
        description={t("settings.importExport.description")}
      >
        <OpmlSection />
      </Section>
    ),
    "backup": (
      <Section
        title={t("settings.backup.title")}
        description={t("settings.backup.description")}
      >
        <BackupSection />
        <Row
          label={t("settings.backup.reminder.label")}
          htmlFor="backup-reminder"
          hint={t("settings.backup.reminder.hint")}
        >
          <Switch
            id="backup-reminder"
            checked={settings.backupReminder}
            onCheckedChange={(backupReminder) => void updateSettings({ backupReminder })}
          />
        </Row>
      </Section>
    ),
    "privacy": (
      <Section title={t("settings.privacy.title")}>
        <PrivacyNote />
        <DeleteDataSection />
      </Section>
    ),
    "faq": (
      <Section title={t("settings.faq.title")}>
        <Faq />
      </Section>
    ),
    "about": (
      <Section title={t("settings.about.title")}>
        <About />
      </Section>
    ),
  };

  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<SettingsSectionId>("appearance");
  const viewport = () => scroller.current?.querySelector<HTMLElement>("[data-slot=scroll-area-viewport]");

  // After a jump, the part you picked stays highlighted even if it can't reach the top
  // (short parts near the end), until you scroll yourself.
  const pinned = useRef(false);

  function scrollTo(id: SettingsSectionId, smooth: boolean) {
    pinned.current = true;
    document.getElementById(`settings-${id}`)?.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "auto" });
    setActive(id);
  }

  // Opened from a link that points at a part (like "Import OPML"): go straight there.
  // Each request is followed once, so opening Configure later starts at the top again.
  useEffect(() => {
    if (!jump || jump.n <= lastJump) return;
    lastJump = jump.n;
    scrollTo(jump.section, false);
  }, [jump?.n]); // eslint-disable-line react-hooks/exhaustive-deps

  // Highlight the part at the top of the view; at the very bottom, the last part.
  useEffect(() => {
    const vp = viewport();
    if (!vp) return;
    const update = () => {
      if (pinned.current) return;
      const top = vp.getBoundingClientRect().top + 24;
      let current: SettingsSectionId = SETTINGS_SECTIONS[0].id;
      for (const { id } of SETTINGS_SECTIONS) {
        const el = document.getElementById(`settings-${id}`);
        if (el && el.getBoundingClientRect().top <= top) current = id;
      }
      if (vp.scrollTop + vp.clientHeight >= vp.scrollHeight - 2) current = SETTINGS_SECTIONS.at(-1)!.id;
      setActive(current);
    };
    // Scrolling by hand (wheel, touch, keys) lets the highlight follow again.
    const unpin = () => {
      pinned.current = false;
    };
    vp.addEventListener("scroll", update, { passive: true });
    for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) vp.addEventListener(type, unpin, { passive: true });
    return () => {
      vp.removeEventListener("scroll", update);
      for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) vp.removeEventListener(type, unpin);
    };
  }, []);

  return (
    <div className="flex min-h-0 flex-1">
      <nav aria-label={t("settings.nav")} className="hidden w-56 shrink-0 flex-col gap-1 border-r p-3 md:flex">
        {SETTINGS_SECTIONS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => scrollTo(id, true)}
            aria-current={active === id ? "location" : undefined}
            className={cn(
              "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm",
              active === id
                ? "bg-accent text-accent-foreground font-medium"
                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </button>
        ))}
      </nav>
      <ScrollArea ref={scroller} className="min-h-0 min-w-0 flex-1">
        <div className="mx-auto flex max-w-2xl flex-col gap-8 px-4 py-6 sm:px-6">
          {SETTINGS_SECTIONS.map(({ id }, i) => (
            <div key={id} id={`settings-${id}`} className="flex scroll-mt-6 flex-col gap-8">
              {i > 0 && <Separator />}
              {content[id]}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

function ThemePicker() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();
  // next-themes only knows the stored theme after mounting.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <ToggleGroup
      id="theme"
      type="single"
      variant="outline"
      value={mounted ? theme : undefined}
      onValueChange={(value) => value && setTheme(value)}
    >
      <ToggleGroupItem value="light" aria-label={t("settings.appearance.light")} className="gap-1.5 px-3">
        <SunIcon /> {t("settings.appearance.light")}
      </ToggleGroupItem>
      <ToggleGroupItem value="dark" aria-label={t("settings.appearance.dark")} className="gap-1.5 px-3">
        <MoonIcon /> {t("settings.appearance.dark")}
      </ToggleGroupItem>
      <ToggleGroupItem value="system" aria-label={t("settings.appearance.system")} className="gap-1.5 px-3">
        <MonitorIcon /> {t("settings.appearance.system")}
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

function TopicFilters({ hidden }: { hidden: TopicId[] }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-2">
      <Label>{t("settings.filters.topics.label")}</Label>
      <p className="text-muted-foreground -mt-1 text-xs">
        {t("settings.filters.topics.hint")}
      </p>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t("settings.filters.topics.group")}>
        {TOPIC_IDS.map((id) => {
          const isHidden = hidden.includes(id);
          return (
            <Toggle
              key={id}
              variant="outline"
              size="sm"
              pressed={isHidden}
              onPressedChange={(on) =>
                void updateSettings({ hiddenTopics: on ? [...hidden, id] : hidden.filter((x) => x !== id) })
              }
              aria-label={t("settings.filters.topics.hide", { topic: TOPICS[id].label })}
              className="data-[state=on]:bg-destructive/10 data-[state=on]:text-destructive data-[state=on]:border-destructive/40"
            >
              {isHidden ? <EyeOffIcon /> : <EyeIcon />}
              {TOPICS[id].label}
            </Toggle>
          );
        })}
      </div>
    </div>
  );
}

/** How many filter words or tags show before "Show all". */
const CHIP_LIMIT = 12;

/** The "Show all (N)" / "Show fewer" link at the end of a collapsed chip list. */
function ShowAllChip({ expanded, total, onToggle }: { expanded: boolean; total: number; onToggle: () => void }) {
  const { t } = useTranslation();
  return (
    <li>
      <Button variant="link" size="sm" className="h-7 px-2" aria-expanded={expanded} onClick={onToggle}>
        {expanded ? t("settings.filters.showFewer") : t("settings.filters.showAll", { count: total })}
      </Button>
    </li>
  );
}

function HiddenTags({ tags }: { tags: string[] }) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const newestFirst = [...tags].reverse();
  const shown = expanded ? newestFirst : newestFirst.slice(0, CHIP_LIMIT);
  return (
    <div className="flex flex-col gap-2">
      <Label>{t("settings.filters.tags.label")}</Label>
      <p className="text-muted-foreground -mt-1 text-xs">
        {t("settings.filters.tags.hint")}
      </p>
      <ul className="flex flex-wrap gap-2" aria-label={t("settings.filters.tags.list")}>
        {shown.map((tag) => (
          <li
            key={tag}
            className="bg-secondary text-secondary-foreground flex items-center gap-1 rounded-full py-0.5 pr-1 pl-3 text-sm"
          >
            {tag}
            <Button
              variant="ghost"
              size="icon-xs"
              className="rounded-full"
              aria-label={t("settings.filters.tags.show", { tag })}
              onClick={() => void unhideTag(tag)}
            >
              <XIcon />
            </Button>
          </li>
        ))}
        {tags.length > CHIP_LIMIT && (
          <ShowAllChip expanded={expanded} total={tags.length} onToggle={() => setExpanded((v) => !v)} />
        )}
      </ul>
    </div>
  );
}

function KeywordFilters({ keywords }: { keywords: string[] }) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState("");
  const word = normaliseKeyword(draft);
  const exists = keywords.some((k) => k.toLowerCase() === word.toLowerCase());
  const [expanded, setExpanded] = useState(false);
  const newestFirst = [...keywords].reverse();
  const shown = expanded ? newestFirst : newestFirst.slice(0, CHIP_LIMIT);

  function add(e: FormEvent) {
    e.preventDefault();
    if (!word || exists) return;
    void updateSettings({ keywords: [...keywords, word] });
    setDraft("");
  }

  return (
    <div className="flex flex-col gap-3">
      <form onSubmit={add} className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t("settings.filters.words.placeholder")}
          id="keyword"
          aria-label={t("settings.filters.words.inputLabel")}
          autoComplete="off"
          maxLength={60}
        />
        <Button type="submit" variant="outline" disabled={!word || exists}>
          <PlusIcon /> {t("settings.filters.words.add")}
        </Button>
      </form>
      {exists && <p className="text-muted-foreground text-xs">{t("settings.filters.words.exists", { word })}</p>}
      {keywords.length > 0 ? (
        <ul className="flex flex-wrap gap-2" aria-label={t("settings.filters.words.list")}>
          {shown.map((k) => (
            <li
              key={k}
              className="bg-secondary text-secondary-foreground flex items-center gap-1 rounded-full py-0.5 pr-1 pl-3 text-sm"
            >
              {k}
              <Button
                variant="ghost"
                size="icon-xs"
                className="rounded-full"
                aria-label={t("settings.filters.words.remove", { word: k })}
                onClick={() => void updateSettings({ keywords: keywords.filter((x) => x !== k) })}
              >
                <XIcon />
              </Button>
            </li>
          ))}
          {keywords.length > CHIP_LIMIT && (
            <ShowAllChip expanded={expanded} total={keywords.length} onToggle={() => setExpanded((v) => !v)} />
          )}
        </ul>
      ) : (
        <p className="text-muted-foreground text-sm">{t("settings.filters.words.none")}</p>
      )}
    </div>
  );
}

const REPO_URL = "https://github.com/ba1234scx234s/driftpost";

function About() {
  const inline = "text-foreground underline underline-offset-4";
  return (
    <div className="text-muted-foreground flex flex-col gap-3 text-sm">
      <p>
        <Trans
          i18nKey="settings.about.intro"
          values={{ version: __APP_VERSION__ }}
          components={{
            repo: <a href={REPO_URL} target="_blank" rel="noreferrer" className={inline} />,
          }}
        />
      </p>
      <p>
        <Trans
          i18nKey="settings.about.contact"
          components={{
            mail: <a href="mailto:driftpost_app@pm.me" className={inline} />,
            issues: <a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer" className={inline} />,
          }}
        />
      </p>
      <div>
        <KofiButton />
      </div>
      <Acknowledgement />
    </div>
  );
}

/** Common questions: answered on GitHub, so they don't need translating. */
function Faq() {
  const { t } = useTranslation();
  return (
    <div className="flex max-w-prose flex-col items-start gap-3">
      <p className="text-muted-foreground text-sm">
        {t("settings.faq.description")}
      </p>
      <DocLink href={`${REPO_URL}/blob/main/docs/FAQ.md`}>{t("settings.faq.link")}</DocLink>
    </div>
  );
}

function PrivacyNote() {
  const { t } = useTranslation();
  return (
    <div className="flex max-w-prose flex-col items-start gap-3">
      <p className="text-muted-foreground text-sm">
        {t("settings.privacy.note")}
      </p>
      <DocLink href={`${REPO_URL}/blob/main/docs/PRIVACY.md`}>{t("settings.privacy.link")}</DocLink>
    </div>
  );
}

/** A link to a page in Driftpost's GitHub repo, opening in a new tab. */
function DocLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Button variant="outline" asChild>
      <a href={href} target="_blank" rel="noreferrer">
        {children}
        <ExternalLinkIcon />
      </a>
    </Button>
  );
}

function Section({
  title,
  description,
  id,
  children,
}: {
  title: string;
  description?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-6 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="font-heading text-base font-semibold">{title}</h3>
        {description && <p className="text-muted-foreground text-sm">{description}</p>}
      </div>
      {children}
    </section>
  );
}

/** Line height of an article's body text: three presets, or any value. */
function LineHeightPicker({ lineHeight, custom }: { lineHeight: LineHeightId; custom: number }) {
  const { t } = useTranslation();
  return (
    <PresetOrCustom
      id="line-height"
      label={t("settings.reading.lineHeight.label")}
      hint={t("settings.reading.lineHeight.hint")}
      options={Object.entries(LINE_HEIGHTS).map(([id, l]) => ({ id, label: l.label }))}
      value={lineHeight}
      onChoose={(value) => void updateSettings({ lineHeight: value as LineHeightId })}
      custom={custom}
      onCustom={(customLineHeight) => void updateSettings({ customLineHeight })}
      range={CUSTOM_LINE_HEIGHT}
      customName={t("settings.reading.lineHeight.custom")}
    />
  );
}

/** A row of preset choices plus "Custom", which shows a number field for the reader's own value. */
function PresetOrCustom(props: {
  id: string;
  label: string;
  hint: string;
  options: { id: string; label: string; name?: string }[];
  value: string;
  onChoose: (value: string) => void;
  custom: number;
  onCustom: (value: number) => void;
  range: { min: number; max: number; step: number };
  customName: string;
}) {
  const { t } = useTranslation();
  const { custom, range } = props;
  const [draft, setDraft] = useState(String(custom));
  useEffect(() => setDraft(String(custom)), [custom]);

  const commit = () => {
    const n = Number(draft.replace(",", "."));
    if (!draft.trim() || !Number.isFinite(n)) return setDraft(String(custom));
    const value = Math.round(Math.min(range.max, Math.max(range.min, n)) * 100) / 100;
    setDraft(String(value));
    if (value !== custom) props.onCustom(value);
  };

  return (
    <Row label={props.label} htmlFor={props.id} hint={props.hint} wide>
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          id={props.id}
          type="single"
          variant="outline"
          value={props.value}
          onValueChange={(value) => value && props.onChoose(value)}
        >
          {props.options.map((o) => (
            <ToggleGroupItem key={o.id} value={o.id} aria-label={o.name} className="px-3">
              {o.label}
            </ToggleGroupItem>
          ))}
          <ToggleGroupItem value="custom" className="px-3">
            {t("settings.custom")}
          </ToggleGroupItem>
        </ToggleGroup>
        {props.value === "custom" && (
          <Input
            type="number"
            inputMode="decimal"
            aria-label={props.customName}
            min={range.min}
            max={range.max}
            step={range.step}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && commit()}
            className="w-20"
          />
        )}
      </div>
    </Row>
  );
}

/**
 * A setting: its name and hint on the left, the control on the right. The hint wraps
 * rather than pushing a switch onto a line of its own. Wide controls (button rows, menus)
 * move under the text only when there isn't room beside it, and their buttons wrap too,
 * so nothing runs off a narrow screen at any text size.
 */
export function Row({
  label,
  htmlFor,
  hint,
  wide,
  stacked,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  wide?: boolean;
  /** Always put the control under the label, at full width up to its own size. */
  stacked?: boolean;
  children: ReactNode;
}) {
  if (stacked) {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <Label htmlFor={htmlFor}>{label}</Label>
          {hint && <p className="text-muted-foreground text-xs">{hint}</p>}
        </div>
        <div className="max-w-full">{children}</div>
      </div>
    );
  }
  return (
    <div className={cn("flex items-center justify-between gap-x-6 gap-y-2", wide && "flex-wrap")}>
      <div className={cn("flex min-w-0 flex-col gap-0.5", wide ? "flex-[1_1_14rem]" : "flex-1")}>
        <Label htmlFor={htmlFor}>{label}</Label>
        {hint && <p className="text-muted-foreground text-xs">{hint}</p>}
      </div>
      <div className={wide ? "max-w-full [&_[data-slot=toggle-group]]:flex-wrap" : "shrink-0"}>{children}</div>
    </div>
  );
}
