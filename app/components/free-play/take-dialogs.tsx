import { useState, type FormEvent } from "react";
import { Button } from "~/components/ui/button";
import { Dialog } from "~/components/ui/dialog";
import { useI18n } from "~/i18n";
import { LANGUAGE_INFO } from "~/i18n/languages";

interface SaveTakeProps {
  error: string | null;
  onClose: () => void;
  onSave: (title: string) => void;
}

export function SaveTakeDialog({ error, onClose, onSave }: SaveTakeProps) {
  const { t, language } = useI18n();
  const [title, setTitle] = useState(() => t.freePlay.defaultTitle(new Date().toLocaleDateString(LANGUAGE_INFO[language].locale, { day: "numeric", month: "numeric" })));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (title.trim()) onSave(title.trim());
  };
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()} title={t.freePlay.saveTitle} description={t.freePlay.saveHelp}>
      <form onSubmit={submit} className="mt-5">
        <label className="block text-sm font-medium">
          {t.import.title}
          <input value={title} maxLength={80} onFocus={(event) => event.target.select()} onChange={(event) => setTitle(event.target.value)} className="mt-1.5 h-11 w-full rounded-md border border-line-strong bg-transparent px-3 text-[15px]" />
        </label>
        {error && <p role="alert" className="mt-4 text-pretty text-sm text-danger">{error}</p>}
        <div className="mt-6 flex justify-end">
          <Button type="submit" disabled={!title.trim()}>{t.import.save}</Button>
        </div>
      </form>
    </Dialog>
  );
}

interface UnsavedTakeProps {
  onKeep: () => void;
  onDiscard: () => void;
  onSave: () => void;
}

/** Asks before a recording is lost. */
export function UnsavedTakeDialog({ onKeep, onDiscard, onSave }: UnsavedTakeProps) {
  const { t } = useI18n();
  return (
    <Dialog open onOpenChange={(open) => !open && onKeep()} title={t.freePlay.unsavedTitle} description={t.freePlay.unsavedHelp}>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="danger" onClick={onDiscard}>{t.freePlay.discard}</Button>
        <Button onClick={onSave}>{t.freePlay.save}</Button>
      </div>
    </Dialog>
  );
}
