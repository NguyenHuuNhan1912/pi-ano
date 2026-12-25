import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "~/components/ui/button";
import { Dialog } from "~/components/ui/dialog";
import { TrashIcon } from "~/components/ui/icons";
import { useI18n } from "~/i18n";
import { useLyrics } from "~/stores/lyrics-store";
import { useImportedSongs } from "~/stores/imported-songs-store";

/** Only for songs the user imported. */
export function DeleteSong({ id, title }: { id: string; title: string }) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const remove = useImportedSongs((state) => state.remove);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="ghost" size="lg" className="px-4" onClick={() => setOpen(true)}>
        <TrashIcon className="size-5" aria-hidden />
        {t.import.delete}
      </Button>
      <Dialog open={open} onOpenChange={setOpen} title={t.import.deleteTitle(title)} description={t.import.deleteHelp}>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setOpen(false)}>{t.import.keep}</Button>
          <Button
            variant="danger"
            onClick={async () => {
              await navigate("/categories/my-songs", { replace: true });
              remove(id);
              useLyrics.getState().save(id, "");
            }}
          >
            {t.import.delete}
          </Button>
        </div>
      </Dialog>
    </>
  );
}
