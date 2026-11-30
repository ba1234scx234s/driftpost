import { useState } from "react";
import { Loader2Icon, Trash2Icon } from "lucide-react";
import { toast } from "sonner";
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
      toast.error("Couldn't delete everything", { description: "Close other Driftpost tabs and try again." });
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="destructive" onClick={() => setOpen(true)}>
        <Trash2Icon />
        Delete all data
      </Button>
      <p className="text-muted-foreground text-sm">
        Removes your feeds, posts, read status, settings and filters from this browser.
      </p>

      <AlertDialog open={open} onOpenChange={(next) => !deleting && setOpen(next)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete all data?</AlertDialogTitle>
            <AlertDialogDescription>
              Everything Driftpost keeps in this browser is deleted: your feeds, posts, read status, settings and
              filters. This can't be undone, so download a backup first if you might want them back.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={deleting}
              onClick={(e) => {
                e.preventDefault(); // keep the dialog open until it's done
                void erase();
              }}
            >
              {deleting && <Loader2Icon className="animate-spin" />}
              Delete everything
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
