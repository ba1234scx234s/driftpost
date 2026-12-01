import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PostTags } from "@/components/post-tags";
import { SelectionFilter } from "@/components/selection-filter";
import { useLiveQuery } from "dexie-react-hooks";
import { useTranslation } from "react-i18next";
import {
  ArrowLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  Loader2Icon,
  PlayIcon,
  XIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { loadFullArticle, sanitiseArticle, shouldLoadFullText } from "@/lib/article";
import { db, type Feed, type Item } from "@/lib/db";
import { useSettings } from "@/lib/settings";
import { youTubeId, youTubeThumbnail } from "@/lib/youtube";
import { useSwipe } from "@/hooks/use-swipe";
import { relativeTime } from "@/lib/time";
import i18n from "@/i18n";

interface Props {
  item: Item;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  /** Shown instead of the article: the card after the last one in the list. */
  end?: ReactNode;
}

/** The third column: one article, shown in the app. */
export function Reader({ item, onClose, onPrev, onNext, end }: Props) {
  const { t } = useTranslation();
  const feed = useLiveQuery(() => db.feeds.get(item.feedId), [item.feedId]);
  // Read the live row so a fetched full text shows as soon as it's saved. While the
  // query for a newly opened article is loading it still returns the previous row,
  // so only trust it when the ids match.
  const row = useLiveQuery(() => db.items.get(item.id), [item.id]);
  const live = row?.id === item.id ? row : item;
  // On touch screens: swipe right-to-left for the next article (like →), left-to-right for the previous.
  const swipeArea = useRef<HTMLDivElement>(null);
  useSwipe(swipeArea, { onLeft: onNext, onRight: onPrev });

  return (
    <section className="bg-background flex min-h-0 min-w-0 flex-1 flex-col" aria-label={t("reader.article")}>
      <header className="flex h-13 shrink-0 items-center gap-1 border-b px-2 sm:px-4">
        <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label={t("reader.backToList")} className="lg:hidden">
          <ArrowLeftIcon />
        </Button>
        <NavButton label={t("reader.previous")} keyHint="←" onClick={onPrev}>
          <ChevronLeftIcon />
        </NavButton>
        <NavButton label={t("reader.next")} keyHint="→" onClick={onNext}>
          <ChevronRightIcon />
        </NavButton>
        <div className="ml-auto flex items-center gap-1">
          {live.link && !end && (
            <Button variant="ghost" size="sm" asChild>
              <a href={live.link} target="_blank" rel="noopener noreferrer">
                <ExternalLinkIcon />
                <span className="hidden sm:inline">{t("reader.openOriginal")}</span>
              </a>
            </Button>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={onClose}
                aria-label={t("reader.close")}
                className="hidden lg:inline-flex"
              >
                <XIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{t("reader.closeTooltip")}</TooltipContent>
          </Tooltip>
        </div>
      </header>

      <div ref={swipeArea} className="flex min-h-0 flex-1 flex-col">
        {end ?? <ArticleView key={live.id} item={item} live={live} feed={feed} />}
      </div>
    </section>
  );
}

type FullState = "idle" | "loading" | "done" | "failed";

/** The article's text in Driftpost's own layout. */
function ArticleView({ item, live, feed }: { item: Item; live: Item; feed: Feed | undefined }) {
  const { t } = useTranslation();
  const [full, setFull] = useState<FullState>("idle");

  // When the feed only has a preview of its own article, fetch the page and pull out the text.
  useEffect(() => {
    if (!feed || feed.id !== item.feedId || !shouldLoadFullText(item, feed)) return;
    let cancelled = false;
    setFull("loading");
    loadFullArticle(item)
      .then((html) => !cancelled && setFull(html ? "done" : "failed"))
      .catch(() => !cancelled && setFull("failed"));
    return () => {
      cancelled = true;
    };
    // Only when a different article opens, not on every live update of this one.
  }, [item.id, feed?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const { loadImages } = useSettings();
  const videoId = youTubeId(live.link);
  const html = useMemo(() => {
    const source = live.fullContent ?? live.content ?? (live.summary ? `<p>${escapeHtml(live.summary)}</p>` : "");
    return sanitiseArticle(source, live.link, loadImages);
  }, [live.fullContent, live.content, live.summary, live.link, loadImages]);

  const date = new Date(live.published);
  const articleRef = useRef<HTMLElement>(null);

  return (
    <ScrollArea className="min-h-0 flex-1">
      <SelectionFilter containerRef={articleRef} />
      <article ref={articleRef} className="mx-auto max-w-[68ch] px-5 py-8 sm:px-8">
        <p className="text-muted-foreground mb-2 text-sm">
          {feed?.title && <>{feed.title} · </>}
          {/* Short, like the list ("2 hours ago"); the full date and time on hover. */}
          <time
            dateTime={date.toISOString()}
            title={date.toLocaleString(i18n.language, { dateStyle: "long", timeStyle: "short" })}
          >
            {relativeTime(live.published)}
          </time>
        </p>
        <h1 className="font-heading text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
          {live.title}
        </h1>
        <PostTags item={live} />
        {videoId && live.link && (
          <YouTubeVideo id={videoId} link={live.link} image={live.image} showImage={loadImages} />
        )}

        {full === "loading" && (
          <p className="text-muted-foreground mt-6 flex items-center gap-2 text-sm">
            <Loader2Icon className="size-4 animate-spin" /> {t("reader.loadingFull")}
          </p>
        )}
        {full === "failed" && !live.fullContent && (
          <p className="text-muted-foreground bg-muted mt-6 rounded-md px-3 py-2 text-sm">
            {t("reader.fullFailed")}{" "}
            {live.link && (
              <a href={live.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {t("reader.readOnSite")}
              </a>
            )}
          </p>
        )}

        <div
          className="prose prose-neutral dark:prose-invert prose-img:rounded-md prose-a:underline-offset-2 prose-pre:whitespace-pre-wrap mt-8 leading-(--article-leading) max-w-none break-words"
          // Sanitised by DOMPurify in sanitiseArticle.
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </ScrollArea>
  );
}

/**
 * A YouTube video: its still (when pictures load) with a play symbol, both opening the video
 * on YouTube. YouTube only hears from Driftpost readers who click through.
 */
function YouTubeVideo({ id, link, image, showImage }: { id: string; link: string; image?: string; showImage: boolean }) {
  const { t } = useTranslation();
  return (
    <div className="mt-6 flex flex-col items-start gap-3">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("reader.youtube.watch")}
        className="group bg-muted relative grid aspect-video w-full place-items-center overflow-hidden rounded-md"
      >
        {showImage && (
          <img
            src={image ?? youTubeThumbnail(id)}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute inset-0 size-full object-cover"
          />
        )}
        <span className="relative grid size-16 place-items-center rounded-full bg-black/70 text-white transition-colors group-hover:bg-black/85">
          <PlayIcon className="size-7 translate-x-0.5 fill-current" aria-hidden />
        </span>
      </a>
      <Button variant="outline" size="sm" asChild>
        <a href={link} target="_blank" rel="noopener noreferrer">
          <ExternalLinkIcon />
          {t("reader.youtube.watch")}
        </a>
      </Button>
    </div>
  );
}

function NavButton(props: { label: string; keyHint: string; onClick?: () => void; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon-sm" onClick={props.onClick} disabled={!props.onClick} aria-label={props.label}>
          {props.children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        {props.label} ({props.keyHint})
      </TooltipContent>
    </Tooltip>
  );
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}
