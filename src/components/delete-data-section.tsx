import { useState } from "react";
import { Loader2Icon, Trash2Icon } from "lucide-react";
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
import { deleteAllData } from "@/lib/erase";

/** Configure → Privacy: removes everything Driftpost keeps on this device, then starts afresh. */
export function DeleteDataSection() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function erase() {
    setDeleting(true);
    try {
      await deleteAllData();
      // Start again from the welcome screen, with nothing left in memory either.
      location.replace("/");
    } catch {
      setDeleting(false);
      toast.error(t("deleteData.toast.failed"), { description: t("deleteData.toast.failedHint") });
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="destructive" onClick={() => setOpen(true)}>
        <Trash2Icon />
        {t("deleteData.button")}
      </Button>
      <p className="text-muted-foreground text-sm">
        {t("deleteData.summary")}
      </p>

      <AlertDialog open={open} onOpenChange={(next) => !deleting && setOpen(next)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("deleteData.confirm.title")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("deleteData.confirm.description")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>{t("deleteData.confirm.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={deleting}
              onClick={(e) => {
                e.preventDefault(); // keep the dialog open until it's done
                void erase();
              }}
            >
              {deleting && <Loader2Icon className="animate-spin" />}
              {t("deleteData.confirm.action")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
