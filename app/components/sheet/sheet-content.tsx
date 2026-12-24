import { useMemo, useState } from "react";
import { Button } from "~/components/ui/button";
import { Segmented } from "~/components/ui/segmented";
import { createLetterSheet } from "~/features/sheet/letter-sheet";
import type { Hand, PianoSong } from "~/features/songs/song-schema";
import { useKeyLayout } from "~/hooks/use-key-layout";
import { useI18n } from "~/i18n";
import { useLyrics } from "~/stores/lyrics-store";
import { LyricsForm } from "./lyrics-form";
import { SheetView } from "./sheet-view";

const HANDS = ["left", "right"] as const;

interface SheetContentProps {
  song: PianoSong;
  initialHand?: Hand;
  /** Where the movable keys are now. Without it they are assumed to follow the song. */
  baseMidi?: number;
}

/** Every key to press in the song, laid out to read like sheet music. */
export function SheetContent({ song, initialHand = "right", baseMidi }: SheetContentProps) {
  const { t } = useI18n();
  const layout = useKeyLayout();
  const lyrics = useLyrics((state) => state.lyrics[song.id] ?? "");
  const [hand, setHand] = useState(initialHand);
  const [editing, setEditing] = useState(false);
  const sheet = useMemo(
    () => createLetterSheet(song, hand, layout, { base: layout.home ?? baseMidi ?? 60, follow: layout.home !== null || baseMidi === undefined }, lyrics),
    [song, hand, layout, baseMidi, lyrics],
  );
  const withWords = hand === "right" && lyrics !== "";

  if (editing) return <LyricsForm songId={song.id} singable={sheet.singable} onDone={() => setEditing(false)} />;
  return (
    <>
      <p className="mt-1 text-pretty text-sm text-soft">{withWords ? t.sheet.helpLyrics : t.sheet.help}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Segmented label={t.player.handsToPlay} value={hand} options={HANDS.map((value) => ({ value, label: t.hands[value] }))} onChange={setHand} />
        {sheet.singable > 0 && (
          <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>{lyrics ? t.sheet.editLyrics : t.sheet.addLyrics}</Button>
        )}
      </div>
      <SheetView sections={sheet.sections} showWords={withWords} />
    </>
  );
}
