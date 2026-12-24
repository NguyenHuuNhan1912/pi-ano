import { useState, type FormEvent } from "react";
import { Button } from "~/components/ui/button";
import { Select } from "~/components/ui/select";
import { suggestRoles, type TrackRole } from "~/features/import/hand-split";
import type { ParsedMidi } from "~/features/import/midi-parser";
import { useI18n } from "~/i18n";

const ROLES: TrackRole[] = ["right", "left", "split", "off"];
const FIELD = "mt-1.5 h-11 w-full rounded-md border border-line-strong bg-transparent px-3 text-[15px] placeholder:text-muted";

interface ImportReviewProps {
  parsed: ParsedMidi;
  suggestedTitle: string;
  onBack: () => void;
  onSave: (title: string, artist: string, roles: TrackRole[]) => void;
}

/** Lets the user name the song and correct which track belongs to which hand. */
export function ImportReview({ parsed, suggestedTitle, onBack, onSave }: ImportReviewProps) {
  const { t } = useI18n();
  const [title, setTitle] = useState(suggestedTitle);
  const [artist, setArtist] = useState("");
  const [roles, setRoles] = useState(() => suggestRoles(parsed.tracks));
  const canSave = title.trim() !== "" && roles.some((role) => role !== "off");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (canSave) onSave(title.trim(), artist.trim(), roles);
  };

  return (
    <form onSubmit={submit} className="mt-5">
      <label className="block text-sm font-medium">
        {t.import.title}
        <input className={FIELD} value={title} maxLength={80} onChange={(event) => setTitle(event.target.value)} />
      </label>
      <label className="mt-4 block text-sm font-medium">
        {t.import.artist}
        <input className={FIELD} value={artist} maxLength={80} onChange={(event) => setArtist(event.target.value)} />
      </label>

      <h3 className="mt-6 text-sm font-medium">{t.import.tracks}</h3>
      <p className="text-sm text-muted">{t.import.tracksHelp}</p>
      <ul className="mt-2 max-h-56 overflow-y-auto border-y border-line">
        {parsed.tracks.map((track, index) => {
          const name = track.name || t.import.track(index + 1);
          return (
            <li key={index} className="flex items-center justify-between gap-3 border-b border-line py-2 last:border-0">
              <div className="min-w-0">
                <p className="truncate text-[15px]">{name}</p>
                <p className="text-sm text-muted">{t.units.notes(track.notes.length)}</p>
              </div>
              <Select
                label={t.import.roleOf(name)}
                className="w-36"
                value={roles[index]}
                options={ROLES.map((value) => ({ value, label: t.import.roles[value] }))}
                onChange={(role) => setRoles(roles.map((current, i) => (i === index ? role : current)))}
              />
            </li>
          );
        })}
      </ul>
      {parsed.tempoChanges && <p className="mt-3 text-pretty text-sm text-muted">{t.import.tempoNote}</p>}

      <div className="mt-6 flex justify-end gap-3">
        <Button variant="ghost" onClick={onBack}>{t.import.otherFile}</Button>
        <Button type="submit" disabled={!canSave}>{t.import.save}</Button>
      </div>
    </form>
  );
}
