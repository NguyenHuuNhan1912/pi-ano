import { useState } from "react";
import { useNavigate } from "react-router";
import { Dialog } from "~/components/ui/dialog";
import { createImportedSong } from "~/features/import/build-song";
import type { TrackRole } from "~/features/import/hand-split";
import { ImportError, parseMidi, type ImportErrorCode, type ParsedMidi } from "~/features/import/midi-parser";
import { useI18n } from "~/i18n";
import { useImportedSongs } from "~/stores/imported-songs-store";
import { FileDrop } from "./file-drop";
import { ImportReview } from "./import-review";

/** "song_gio-piano.mid" -> "song gio piano" */
function titleFrom(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim().slice(0, 80);
}

export default function ImportDialog({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const add = useImportedSongs((state) => state.add);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ImportErrorCode | null>(null);
  const [file, setFile] = useState<{ title: string; parsed: ParsedMidi } | null>(null);

  const fail = (reason: unknown) => {
    if (!(reason instanceof ImportError)) console.error("Import failed", reason);
    setError(reason instanceof ImportError ? reason.code : "notMidi");
  };

  const read = async (source: File) => {
    setBusy(true);
    setError(null);
    try {
      setFile({ title: titleFrom(source.name), parsed: await parseMidi(await source.arrayBuffer()) });
    } catch (reason) {
      fail(reason);
    } finally {
      setBusy(false);
    }
  };

  const save = (title: string, artist: string, roles: TrackRole[]) => {
    if (!file) return;
    try {
      const song = add(createImportedSong(file.parsed, roles, title, artist));
      onClose();
      void navigate(`/songs/${song.slug}`);
    } catch (reason) {
      fail(reason);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()} title={t.import.heading} description={file ? t.import.reviewHelp : t.import.help}>
      {file ? (
        <ImportReview
          parsed={file.parsed}
          suggestedTitle={file.title}
          onSave={save}
          onBack={() => {
            setFile(null);
            setError(null);
          }}
        />
      ) : (
        <FileDrop busy={busy} onFile={(source) => void read(source)} />
      )}
      {error && <p role="alert" className="mt-4 text-pretty text-sm text-danger">{t.import.errors[error]}</p>}
    </Dialog>
  );
}
