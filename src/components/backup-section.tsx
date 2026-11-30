import { useRef, useState, type ChangeEvent } from "react";
import { HardDriveDownloadIcon, HardDriveUploadIcon, Loader2Icon } from "lucide-react";
import { toast } from "sonner";
import { Trans, useTranslation } from "react-i18next";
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
  BackupError,
  describeBackup as describe,
  downloadBackup,
  readBackup,
  readBackupFile,
  restoreBackup,
  summarise,
  type BackupSummary,
} from "@/lib/backup";
import { useSettings } from "@/lib/settings";
import { daysAgo } from "@/lib/time";

type Pending = { backup: ReturnType<typeof readBackup>; summary: BackupSummary };

/** Configure → Backup & restore: download everything as one file, or restore from one. */
export function BackupSection() {
  const { t } = useTranslation();
  const [saving, setSaving] = useState(false);
  const { lastBackupAt } = useSettings();

  async function download() {
    setSaving(true);
    try {
      const summary = await downloadBackup();
      toast.success(t("backup.toast.downloaded"), { description: describe(summary) });
    } catch {
      toast.error(t("backup.toast.downloadFailed"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={download} disabled={saving}>
          {saving ? <Loader2Icon className="animate-spin" /> : <HardDriveDownloadIcon />}
          {t("backup.download")}
        </Button>
        <RestoreBackupButton />
      </div>
      <p className="text-muted-foreground text-sm">
        {lastBackupAt ? (
          <Trans
            i18nKey="backup.lastBackup"
            values={{ when: daysAgo(lastBackupAt) }}
            components={{
              time: (
                <time dateTime={new Date(lastBackupAt).toISOString()} title={new Date(lastBackupAt).toLocaleString()} />
              ),
            }}
          />
        ) : (
          t("backup.lastBackupNever")
        )}
      </p>
    </>
  );
}

/** Picks a Driftpost backup file and, once confirmed, replaces everything in this browser with it. */
export function RestoreBackupButton({ label }: { label?: string }) {
  const { t } = useTranslation();
  const fileInput = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [restoring, setRestoring] = useState(false);

  async function pick(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // so picking the same file again works
    if (!file) return;
    try {
      const backup = readBackup(await readBackupFile(file));
      setPending({ backup, summary: summarise(backup) });
    } catch (err) {
      toast.error(err instanceof BackupError ? err.message : t("backup.toast.readFailed"));
    }
  }

  async function restore() {
    if (!pending) return;
    setRestoring(true);
    try {
      await restoreBackup(pending.backup);
      toast.success(t("backup.toast.restored"));
      // Start fresh so every screen, the theme and the font pick up the restored state.
      setTimeout(() => window.location.reload(), 600);
    } catch {
      setRestoring(false);
      setPending(null);
      toast.error(t("backup.toast.restoreFailed"));
    }
  }

  return (
    <>
      <Button variant="outline" onClick={() => fileInput.current?.click()}>
        <HardDriveUploadIcon />
        {label ?? t("backup.restore")}
      </Button>
      <input ref={fileInput} type="file" accept=".json,.gz,application/json,application/gzip" className="hidden" onChange={pick} />

      <AlertDialog open={!!pending} onOpenChange={(open) => !open && !restoring && setPending(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("backup.confirm.title")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("backup.confirm.description", { summary: pending ? describe(pending.summary) : "" })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={restoring}>{t("backup.confirm.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={restoring}
              onClick={(e) => {
                e.preventDefault(); // keep the dialog open until it's done
                void restore();
              }}
            >
              {restoring && <Loader2Icon className="animate-spin" />}
              {t("backup.confirm.action")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
