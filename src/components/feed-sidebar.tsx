import { useRef, useState } from "react";
import {
  closestCenter,
  DndContext,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { CSS } from "@dnd-kit/utilities";
import { useLiveQuery } from "dexie-react-hooks";
import { useTranslation } from "react-i18next";
import { CircleAlertIcon, InboxIcon, RotateCcwClockIcon, SunIcon } from "lucide-react";
import { FeedIcon } from "@/components/feed-icon";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { db, type Feed } from "@/lib/db";
import { inSidebarOrder, reorderFeeds } from "@/lib/feeds";
import { cn } from "@/lib/utils";
import { type FilterablePost } from "@/lib/settings";
import { startOfToday, startOfYesterday, type Screen } from "@/lib/views";

interface Props {
  selected: Screen;
  onSelect: (screen: Screen) => void;
  /** Keyword filter: hidden posts don't count as unread. */
  hidden: (post: FilterablePost) => boolean;
}

export function FeedSidebar({ selected, onSelect, hidden }: Props) {
  const { t } = useTranslation();
  const feedRows = useLiveQuery(async () => inSidebarOrder(await db.feeds.toArray()), []);
  const feeds = feedRows ?? [];
  // Nothing followed yet: All, Yesterday and Today would only lead to empty lists.
  const noFeeds = feedRows?.length === 0;
  // Unread counts stay small and quiet on purpose.
  const today = startOfToday();
  const yesterday = startOfYesterday();
  const unread = useLiveQuery(async () => {
    const counts = new Map<number, number>();
    let allCount = 0;
    let todayCount = 0;
    let yesterdayCount = 0;
    await db.items.where("read").equals(0).each((it) => {
      if (hidden(it)) return;
      counts.set(it.feedId, (counts.get(it.feedId) ?? 0) + 1);
      if (it.copy) return; // counted once, under its first feed
      allCount++;
      if (it.published >= today) todayCount++;
      else if (it.published >= yesterday) yesterdayCount++;
    });
    return { counts, all: allCount, today: todayCount, yesterday: yesterdayCount };
  }, [today, yesterday, hidden]);

  // Feeds with nothing unread go behind a "N feeds read" link, except the one you're in.
  const [showReadFeeds, setShowReadFeeds] = useState(false);
  const isRead = (feed: Feed) => !!unread && !unread.counts.get(feed.id) && selected !== feed.id;
  const readFeedCount = feeds.filter(isRead).length;
  const shownFeeds = readFeedCount && !showReadFeeds ? feeds.filter((f) => !isRead(f)) : feeds;

  // Drag feeds into your own order. A mouse drags as soon as it moves; on touch you press and
  // hold first, so a swipe still scrolls the list.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 300, tolerance: 8 } }),
  );
  // The mouse is let go over the row it dragged, which would also count as a click on it.
  const justDragged = useRef(false);
  const titleOf = (id: number | string) => feeds.find((f) => f.id === Number(id))?.title ?? "";
  function dropped({ active, over }: DragEndEvent) {
    justDragged.current = true;
    setTimeout(() => (justDragged.current = false));
    if (!over || active.id === over.id) return;
    const ids = feeds.map((f) => f.id);
    void reorderFeeds(arrayMove(ids, ids.indexOf(Number(active.id)), ids.indexOf(Number(over.id))));
  }

  return (
    <ScrollArea className="min-h-0 flex-1">
      <nav className="flex flex-col gap-0.5 p-2" aria-label={t("sidebar.feeds")}>
        {!noFeeds && (
          <>
            <SidebarRow
              active={selected === "all"}
              onClick={() => onSelect("all")}
              icon={<InboxIcon className="size-4" />}
              label={t("sidebar.allPosts")}
              count={unread?.all}
            />
            <SidebarRow
              active={selected === "yesterday"}
              onClick={() => onSelect("yesterday")}
              icon={<RotateCcwClockIcon className="size-4" />}
              label={t("sidebar.yesterday")}
              count={unread?.yesterday}
            />
            <SidebarRow
              active={selected === "today"}
              onClick={() => onSelect("today")}
              icon={<SunIcon className="size-4" />}
              label={t("sidebar.today")}
              count={unread?.today}
            />
          </>
        )}
        {feeds.length > 0 && <p className="text-muted-foreground px-2 pt-4 pb-1 text-xs font-medium">{t("sidebar.feeds")}</p>}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          modifiers={[restrictToVerticalAxis]}
          onDragStart={() => navigator.vibrate?.(10)}
          onDragEnd={dropped}
          accessibility={{
            announcements: {
              onDragStart: ({ active }) => t("sidebar.drag.start", { title: titleOf(active.id) }),
              onDragOver: () => undefined,
              onDragEnd: ({ active }) => t("sidebar.drag.end", { title: titleOf(active.id) }),
              onDragCancel: ({ active }) => t("sidebar.drag.cancel", { title: titleOf(active.id) }),
            },
          }}
        >
          <SortableContext items={shownFeeds.map((f) => f.id)} strategy={verticalListSortingStrategy}>
            {shownFeeds.map((feed) => (
              <SortableFeedRow key={feed.id} id={feed.id}>
                <SidebarRow
                  active={selected === feed.id}
                  onClick={() => !justDragged.current && onSelect(feed.id)}
                  icon={<FeedIcon feed={feed} />}
                  label={feed.title}
                  count={unread?.counts.get(feed.id)}
                  error={feed.lastError}
                />
              </SortableFeedRow>
            ))}
          </SortableContext>
        </DndContext>
        {readFeedCount > 0 && (
          <button
            type="button"
            onClick={() => setShowReadFeeds((v) => !v)}
            aria-expanded={showReadFeeds}
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 mt-1 self-start rounded-sm px-2 py-1 text-xs underline-offset-2 outline-none hover:underline focus-visible:ring-[3px]"
          >
            {showReadFeeds
              ? t("sidebar.hideReadFeeds")
              : t("sidebar.readFeeds", { count: readFeedCount })}
          </button>
        )}
        {noFeeds && (
          <p className="text-muted-foreground px-2 pt-2 text-sm">{t("sidebar.empty")}</p>
        )}
      </nav>
    </ScrollArea>
  );
}

function SortableFeedRow({ id, children }: { id: number; children: React.ReactNode }) {
  // Keyboard users move feeds from the feed's ⋯ menu instead, so the row's own attributes
  // (a focusable "button" with drag instructions) are left off and Enter and Space stay clicks.
  const { listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      // Stops the browser dragging the feed's icon picture out as a link instead.
      onDragStart={(e) => e.preventDefault()}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn(
        "rounded-md select-none [-webkit-touch-callout:none]",
        isDragging && "bg-background relative z-10 shadow-md",
      )}
    >
      {children}
    </div>
  );
}

export function SidebarRow(props: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count?: number;
  error?: string;
}) {
  const { t } = useTranslation();
  return (
    <div
      className={cn(
        "group hover:bg-accent flex items-center rounded-md pr-1 transition-colors",
        props.active && "bg-accent",
      )}
    >
      <button
        type="button"
        onClick={props.onClick}
        aria-current={props.active ? "page" : undefined}
        className="flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 text-left text-sm"
      >
        <span className="text-muted-foreground flex size-4 shrink-0 items-center justify-center">{props.icon}</span>
        <span className="truncate" title={props.label}>{props.label}</span>
        {props.error && (
          <Tooltip>
            <TooltipTrigger asChild>
              <CircleAlertIcon className="text-destructive size-3.5 shrink-0" aria-label={t("sidebar.refreshFailed")} />
            </TooltipTrigger>
            <TooltipContent>{props.error}</TooltipContent>
          </Tooltip>
        )}
        {!!props.count && (
          <span className="text-muted-foreground ml-auto pl-2 text-xs tabular-nums">{props.count}</span>
        )}
      </button>
    </div>
  );
}
