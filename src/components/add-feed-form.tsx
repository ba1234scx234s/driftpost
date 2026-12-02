import { useState, type FormEvent, type Ref } from "react";
import { Loader2Icon, PlusIcon } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlreadyFollowingError } from "@/lib/discover";
import { subscribe } from "@/lib/feeds";
import type { Feed } from "@/lib/db";

export function AddFeedForm({
  onAdded,
  onShowFeed,
  onCancel,
  inputRef,
}: {
  onAdded: (feed: Feed) => void;
  onShowFeed: (feedId: number) => void;
  /** Esc in the field: close the form. */
  onCancel?: () => void;
  inputRef?: Ref<HTMLInputElement>;
}) {
  const { t } = useTranslation();
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!value.trim() || busy) return;
    setBusy(true);
    try {
      const feed = await subscribe(value);
      toast.success(t("addFeed.following", { title: feed.title }));
      setValue("");
      onAdded(feed);
    } catch (err) {
      if (err instanceof AlreadyFollowingError) {
        // Not an error as such: point to the feed you already have.
        const { id } = err.feed;
        toast.info(err.message, { action: { label: t("addFeed.show"), onClick: () => onShowFeed(id) } });
        setValue("");
        return;
      }
      toast.error(t("addFeed.error"), { description: err instanceof Error ? err.message : undefined });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        ref={inputRef}
        value={value}
        onKeyDown={(e) => {
          if (e.key === "Escape" && onCancel) {
            setValue("");
            onCancel();
          }
        }}
        onChange={(e) => setValue(e.target.value)}
        placeholder={t("addFeed.placeholder")}
        aria-label={t("addFeed.placeholder")}
        inputMode="url"
        autoComplete="off"
        spellCheck={false}
        disabled={busy}
      />
      <Button type="submit" size="icon" disabled={busy || !value.trim()} aria-label={t("addFeed.follow")}>
        {busy ? <Loader2Icon className="animate-spin" /> : <PlusIcon />}
      </Button>
    </form>
  );
}
