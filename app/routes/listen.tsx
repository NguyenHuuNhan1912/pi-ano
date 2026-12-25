import { BandPicker } from "~/components/listen/band-picker";
import { ListenBar } from "~/components/listen/listen-bar";
import { ListenSongs } from "~/components/listen/listen-songs";
import { RecordingDialogs } from "~/components/listen/recording-dialogs";
import { Page } from "~/components/shared/page";
import { PageHeading } from "~/components/shared/page-heading";
import { SwitchRow } from "~/components/ui/switch";
import { band } from "~/features/audio/band";
import { listening } from "~/features/playback/listening";
import { useRecording } from "~/features/recording/recording";
import { useListening } from "~/hooks/use-listening";
import { getI18n, pageTitle, useI18n } from "~/i18n";

export const meta = () => pageTitle(getI18n().t.nav.listen);

export default function Listen() {
  const { t, text } = useI18n();
  const player = useListening();
  const recordingFailed = useRecording((state) => state.failed);
  return (
    <>
      <Page>
        <PageHeading title={t.nav.listen}>{t.listen.intro}</PageHeading>
        {player.failed && <p role="alert" className="mb-5 rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-[15px]">{t.listen.failed}</p>}
        {recordingFailed && <p role="alert" className="mb-5 rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-[15px]">{t.listen.recordFailed}</p>}
        <h2 className="mb-4 text-xl font-semibold tracking-tight">{t.listen.instruments}</h2>
        <BandPicker value={player.instrument} loading={player.loading} onChange={player.chooseInstrument} />
        <div className="mt-3 min-h-18 max-w-xl">
          {player.instrument !== "piano" && <SwitchRow label={t.listen.backing} description={t.listen.backingHelp} checked={player.backing} onChange={player.setBacking} />}
        </div>
        <h2 className="mb-3 mt-7 text-xl font-semibold tracking-tight">{t.listen.songs}</h2>
        <ListenSongs songs={player.songs} current={player.song} playing={player.playing} onChoose={player.chooseSong} />
      </Page>
      <ListenBar
        song={player.song}
        instrumentName={text(band.find(({ id }) => id === player.instrument)!.name)}
        playing={player.playing}
        loading={player.loading}
        onToggle={player.toggle}
        onPrevious={player.previous}
        onNext={player.next}
        getPosition={listening.getPosition}
        onSeek={player.seek}
        onRecord={player.record}
      />
      <RecordingDialogs />
    </>
  );
}
