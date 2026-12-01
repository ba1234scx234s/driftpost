import { useRef, useState, type ChangeEvent } from "react";
import { DownloadIcon, Loader2Icon, UploadIcon } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import i18n from "@/i18n";
import { Button } from "@/components/ui/button";
import { exportOpml, importOpml } from "@/lib/feeds";
import { localDate } from "@/lib/time";

const MAX_FILE_BYTES = 2 * 1024 * 1024;

/** Configure → Import & export feeds: move subscriptions to and from other feed readers. */
export function OpmlSection() {
  const { t } = useTranslation();
  async function handleExport() {
    const { text, count } = await exportOpml();
    if (!count) {
      toast(t("opml.toast.noFeeds"));
      return;
    }
    const url = URL.createObjectURL(new Blob([text], { type: "text/x-opml;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `driftpost-subscriptions-${localDate()}.opml`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success(t("opml.toast.exported", { count }));
  }

  return (
    <div className="flex flex-wrap gap-2">
      <ImportOpmlButton />
      <Button variant="outline" onClick={handleExport}>
        <DownloadIcon />
        {t("opml.export")}
      </Button>
    </div>
  );
}

/** Picks an OPML file from another feed reader and follows every feed in it. */
export function ImportOpmlButton({ label }: { label?: string }) {
  const { t } = useTranslation();
  const fileInput = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow picking the same file again
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      toast.error(t("opml.toast.tooLarge"));
      return;
    }

    setBusy(true);
    const id = toast.loading(t("opml.toast.reading"));
    try {
      const result = await importOpml(await file.text(), (done, total) => {
        if (total) toast.loading(t("opml.toast.fetching", { done, total }), { id });
      });
      toast.success(importSummary(result), {
        id,
        description: duplicateNote(result.duplicates),
        duration: result.duplicates.length ? 8000 : undefined,
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("opml.toast.failed"), { id });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Button variant="outline" onClick={() => fileInput.current?.click()} disabled={busy}>
        {busy ? <Loader2Icon className="animate-spin" /> : <UploadIcon />}
        {label ?? t("opml.import")}
      </Button>
      <input
        ref={fileInput}
        type="file"
        accept=".opml,.xml,text/x-opml,text/xml,application/xml"
        className="hidden"
        onChange={handleFile}
      />
    </>
  );
}

function importSummary({ added, duplicates, failed }: { added: number; duplicates: string[]; failed: number }): string {
  const t = i18n.t.bind(i18n);
  if (!added) return duplicates.length ? t("opml.summary.allFollowed") : t("opml.summary.nothing");
  const parts = [t("opml.summary.imported", { count: added })];
  if (duplicates.length) parts.push(t("opml.summary.alreadyFollowed", { count: duplicates.length }));
  if (failed) parts.push(t("opml.summary.failed", { count: failed }));
  return parts.join(" · ");
}

/** Names the skipped duplicates so you can see what was left out. */
function duplicateNote(duplicates: string[]): string | undefined {
  if (!duplicates.length) return undefined;
  const names = [...new Set(duplicates)];
  const shown = names.slice(0, 3).join(", ");
  if (names.length > 3) return i18n.t("opml.duplicateNoteMore", { shown, count: names.length - 3 });
  return i18n.t("opml.duplicateNote", { shown });
}
