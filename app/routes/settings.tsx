import { useState, type ReactNode } from "react";
import { KeyLayoutRow } from "~/components/player/keyboard-size-row";
import { InstrumentPicker } from "~/components/shared/instrument-picker";
import { Page } from "~/components/shared/page";
import { PageHeading } from "~/components/shared/page-heading";
import { Button } from "~/components/ui/button";
import { Dialog } from "~/components/ui/dialog";
import { Segmented } from "~/components/ui/segmented";
import { Slider } from "~/components/ui/slider";
import { SwitchRow } from "~/components/ui/switch";
import { getI18n, pageTitle, useI18n } from "~/i18n";
import { PLAYBACK_SPEEDS } from "~/services/storage-schema";
import { useImportedSongs } from "~/stores/imported-songs-store";
import { useLibrary } from "~/stores/library-store";
import { useLyrics } from "~/stores/lyrics-store";
import { usePreferences } from "~/stores/preferences-store";
import { formatPercent } from "~/utils/format";

export const meta = () => pageTitle(getI18n().t.nav.settings);

const SPEED_OPTIONS = PLAYBACK_SPEEDS.map((speed) => ({ value: String(speed), label: `${speed}x` }));
const LANGUAGE_OPTIONS = [
  { value: "vi", label: "Tiếng Việt" },
  { value: "en", label: "English" },
] as const;

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-8 md:grid-cols-[12rem_1fr]">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Field({ label, value, children }: { label: string; value?: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
      <p className="text-[15px] font-medium">
        {label} {value && <span className="ml-1 font-normal tabular-nums text-muted">{value}</span>}
      </p>
      {children}
    </div>
  );
}

function ResetData() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const clear = useLibrary((state) => state.clear);
  const reset = usePreferences((state) => state.reset);
  return (
    <>
      <p className="mb-4 text-pretty text-soft">{t.settings.dataHelp}</p>
      <Button variant="danger" onClick={() => setOpen(true)}>{t.settings.reset}</Button>
      <Dialog open={open} onOpenChange={setOpen} title={t.settings.resetTitle} description={t.settings.resetHelp}>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setOpen(false)}>{t.settings.keep}</Button>
          <Button
            variant="danger"
            onClick={() => {
              clear();
              useImportedSongs.getState().clear();
              useLyrics.getState().clear();
              reset();
              setOpen(false);
            }}
          >
            {t.settings.deleteAll}
          </Button>
        </div>
      </Dialog>
    </>
  );
}

export default function Settings() {
  const { t } = useI18n();
  const preferences = usePreferences();
  const { update } = preferences;
  return (
    <Page className="max-w-4xl">
      <PageHeading title={t.nav.settings} />
      <Group title={t.settings.appearance}>
        <Field label={t.settings.language}>
          <Segmented label={t.settings.language} value={preferences.language} options={LANGUAGE_OPTIONS} onChange={(language) => update({ language })} />
        </Field>
        <Field label={t.settings.theme}>
          <Segmented label={t.settings.theme} value={preferences.theme} options={(["dark", "light"] as const).map((value) => ({ value, label: t.settings[value] }))} onChange={(theme) => update({ theme })} />
        </Field>
      </Group>
      <Group title={t.settings.sound}>
        <Field label={t.settings.volume} value={formatPercent(preferences.volume)}>
          <Slider label={t.settings.volume} className="max-w-60" value={preferences.volume} max={1} step={0.01} valueText={formatPercent(preferences.volume)} onChange={(volume) => update({ volume })} />
        </Field>
        <p className="mb-1 mt-3 text-[15px] font-medium">{t.song.instrument}</p>
        <InstrumentPicker />
      </Group>
      <Group title={t.settings.playing}>
        <Field label={t.settings.defaultSpeed}>
          <Segmented label={t.settings.defaultSpeed} value={String(preferences.playbackSpeed)} options={SPEED_OPTIONS} onChange={(speed) => update({ playbackSpeed: Number(speed) })} />
        </Field>
        <SwitchRow label={t.settings.noteNames} description={t.settings.noteNamesHelp} checked={preferences.showNoteLabels} onChange={(showNoteLabels) => update({ showNoteLabels })} />
        <SwitchRow label={t.settings.fingers} description={t.settings.fingersHelp} checked={preferences.showFingerGuides} onChange={(showFingerGuides) => update({ showFingerGuides })} />
        <SwitchRow label={t.settings.hints} description={t.settings.hintsHelp} checked={preferences.showKeyboardHints} onChange={(showKeyboardHints) => update({ showKeyboardHints })} />
        <KeyLayoutRow />
      </Group>
      <Group title={t.settings.dailyGoal}>
        <Field label={t.settings.practiceTime} value={t.settings.perDay(t.units.minutes(preferences.dailyGoalMinutes))}>
          <Slider label={t.settings.dailyGoal} className="max-w-60" value={preferences.dailyGoalMinutes} min={5} max={60} step={5} valueText={t.units.minutes(preferences.dailyGoalMinutes)} onChange={(dailyGoalMinutes) => update({ dailyGoalMinutes })} />
        </Field>
      </Group>
      <Group title={t.settings.data}>
        <ResetData />
      </Group>
      <p className="border-t border-line py-6 text-sm text-muted">
        {t.settings.creditBefore}{" "}
        <a className="underline" href="https://archive.org/details/SalamanderGrandPianoV3" target="_blank" rel="noreferrer">Salamander Grand Piano V3</a> {t.settings.creditBy}{" "}
        <a className="underline" href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noreferrer">CC BY 3.0</a>.
      </p>
    </Page>
  );
}
