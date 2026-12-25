import { useEffect } from "react";
import { useBlocker } from "react-router";
import { Button } from "~/components/ui/button";
import { Dialog } from "~/components/ui/dialog";
import { SaveIcon } from "~/components/ui/icons";
import { recording, useRecording, type FinishedRecording } from "~/features/recording/recording";
import { useI18n } from "~/i18n";
import { formatTime } from "~/utils/format";

function DownloadDialog({ url, fileName, length }: FinishedRecording) {
  const { t } = useI18n();
  return (
    <Dialog open persistent onOpenChange={(open) => !open && recording.discard()} title={t.listen.recordedTitle} description={t.listen.recordedHelp(formatTime(length))}>
      <audio controls src={url} className="mt-5 w-full" />
      <p className="mt-3 truncate text-sm text-muted">{fileName}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button variant="secondary" onClick={recording.discard}>{t.freePlay.discard}</Button>
        <Button asChild>
          {/* Closing at once would revoke the file before the browser has read it. */}
          <a href={url} download={fileName} onClick={() => setTimeout(recording.discard, 1000)}>
            <SaveIcon className="size-5" aria-hidden />
            {t.listen.download}
          </a>
        </Button>
      </div>
    </Dialog>
  );
}

/** Offers a finished recording for download, and asks before leaving would lose one. */
export function RecordingDialogs() {
  const { t } = useI18n();
  const { phase, finished } = useRecording();
  const busy = phase === "recording" || phase === "preparing";
  const blocker = useBlocker(({ currentLocation, nextLocation }) => busy && currentLocation.pathname !== nextLocation.pathname);

  useEffect(() => {
    if (phase === "idle") return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  if (blocker.state === "blocked") {
    return (
      <Dialog open onOpenChange={(open) => !open && blocker.reset()} title={t.freePlay.unsavedTitle} description={t.freePlay.unsavedHelp}>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="danger" onClick={() => blocker.proceed()}>{t.freePlay.discard}</Button>
          <Button
            onClick={() => {
              blocker.reset();
              void recording.finish();
            }}
          >
            {t.freePlay.stopRecording}
          </Button>
        </div>
      </Dialog>
    );
  }
  return finished && <DownloadDialog {...finished} />;
}
