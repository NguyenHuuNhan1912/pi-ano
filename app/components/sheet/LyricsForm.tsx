import { useState, type FormEvent } from "react";
import { Button } from "~/components/ui/button";
import { splitLyrics } from "~/features/sheet/letter-sheet";
import { useI18n } from "~/i18n";
import { useLyrics } from "~/stores/lyrics-store";

interface LyricsFormProps {
  songId: string;
  /** How many syllables the melody has room for. */
  singable: number;
  onDone: () => void;
}

export function LyricsForm({ songId, singable, onDone }: LyricsFormProps) {
  const { t } = useI18n();
  const save = useLyrics((state) => state.save);
  const [text, setText] = useState(() => useLyrics.getState().lyrics[songId] ?? "");
  const [failed, setFailed] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (save(songId, text)) onDone();
    else setFailed(true);
  };
  return (
    <form onSubmit={submit} className="mt-5">
      <label className="block text-sm font-medium">
        {t.sheet.lyrics}
        <textarea autoFocus value={text} onChange={(event) => setText(event.target.value)} rows={10} spellCheck={false} className="mt-1.5 w-full resize-y rounded-md border border-line-strong bg-transparent p-3 text-[15px] font-normal leading-relaxed" />
      </label>
      <p className="mt-1 text-sm tabular-nums text-muted" aria-live="polite">{t.sheet.count(splitLyrics(text).length, singable)}</p>
      <p className="mt-2 text-pretty text-sm text-muted">{t.sheet.lyricsHelp}</p>
      {failed && <p role="alert" className="mt-3 text-sm text-danger">{t.import.errors.storageFull}</p>}
      <div className="mt-5 flex justify-end gap-3">
        <Button variant="ghost" onClick={onDone}>{t.sheet.cancel}</Button>
        <Button type="submit">{t.sheet.saveLyrics}</Button>
      </div>
    </form>
  );
}
