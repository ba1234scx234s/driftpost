import { useId, useRef, useState, type FormEvent, type Ref } from "react";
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
  // Shown under the field, next to what was typed, until the text changes.
  const [error, setError] = useState("");
  const errorId = useId();
  const ownInput = useRef<HTMLInputElement | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!value.trim() || busy) return;
    setBusy(true);
    setError("");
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
      setError(err instanceof Error && err.message ? err.message : t("addFeed.error"));
    } finally {
      setBusy(false);
      // The field was disabled while busy, which drops focus; put it back so it can be fixed.
      setTimeout(() => ownInput.current?.focus());
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-1.5">
      <div className="flex gap-2">
        <Input
          ref={(el) => {
            ownInput.current = el;
            if (typeof inputRef === "function") inputRef(el);
            else if (inputRef) inputRef.current = el;
          }}
          value={value}
          onKeyDown={(e) => {
            if (e.key === "Escape" && onCancel) {
              setValue("");
              setError("");
              onCancel();
            }
          }}
          onChange={(e) => {
            setValue(e.target.value);
            setError("");
          }}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? errorId : undefined}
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
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-destructive px-1 text-xs">
          {error}
        </p>
      )}
    </form>
  );
}
