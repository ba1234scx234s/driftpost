import { useState, type FormEvent } from "react";
import { ArrowDownIcon, ArrowUpIcon, EllipsisIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { useLiveQuery } from "dexie-react-hooks";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { db, type Feed } from "@/lib/db";
import { inSidebarOrder, MAX_TITLE_LENGTH, moveFeed, renameFeed, unsubscribe } from "@/lib/feeds";

/** The ⋯ menu next to a feed's title: rename it, move it in the sidebar, or unfollow it. */
export function FeedMenu({ feed, onUnfollowed }: { feed: Feed; onUnfollowed: () => void }) {
  const { t } = useTranslation();
  const [renaming, setRenaming] = useState(false);
  const [confirming, setConfirming] = useState(false);
  // Where it sits in the sidebar, so the first can't move up and the last can't move down.
  const place = useLiveQuery(async () => {
    const ids = inSidebarOrder(await db.feeds.toArray()).map((f) => f.id);
    return { at: ids.indexOf(feed.id), last: ids.length - 1 };
  }, [feed.id]);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={t("feedMenu.options", { title: feed.title })}>
            <EllipsisIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-44">
          <DropdownMenuItem onSelect={() => setRenaming(true)}>
            <PencilIcon />
            {t("feedMenu.rename")}
          </DropdownMenuItem>
          <DropdownMenuItem disabled={!place || place.at <= 0} onSelect={() => void moveFeed(feed.id, -1)}>
            <ArrowUpIcon />
            {t("feedMenu.moveUp")}
          </DropdownMenuItem>
          <DropdownMenuItem
            disabled={!place || place.at < 0 || place.at >= place.last}
            onSelect={() => void moveFeed(feed.id, 1)}
          >
            <ArrowDownIcon />
            {t("feedMenu.moveDown")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => setConfirming(true)}>
            <Trash2Icon />
            {t("feedMenu.unfollowMenu")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <RenameDialog feed={feed} open={renaming} onOpenChange={setRenaming} />

      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("feedMenu.unfollow.title", { title: feed.title })}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("feedMenu.unfollow.description")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("feedMenu.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={async () => {
                await unsubscribe(feed.id);
                toast(t("feedMenu.unfollow.done", { title: feed.title }));
                onUnfollowed();
              }}
            >
              {t("feedMenu.unfollow.confirm")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function RenameDialog({
  feed,
  open,
  onOpenChange,
}: {
  feed: Feed;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const [name, setName] = useState(feed.title);
  const clean = name.trim();

  // Start from the current name each time the dialog opens.
  function handleOpenChange(next: boolean) {
    if (next) setName(feed.title);
    onOpenChange(next);
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!clean) return;
    if (clean !== feed.title) await renameFeed(feed.id, clean);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md" onOpenAutoFocus={() => setName(feed.title)}>
        <form onSubmit={save} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>{t("feedMenu.renameDialog.title")}</DialogTitle>
            <DialogDescription>{t("feedMenu.renameDialog.description")}</DialogDescription>
          </DialogHeader>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label={t("feedMenu.renameDialog.label")}
            maxLength={MAX_TITLE_LENGTH}
            autoFocus
            onFocus={(e) => e.currentTarget.select()}
          />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t("feedMenu.cancel")}
            </Button>
            <Button type="submit" disabled={!clean}>
              {t("feedMenu.renameDialog.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
