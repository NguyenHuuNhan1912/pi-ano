import { useEffect, useState } from "react";
import { Button } from "~/components/ui/button";
import { LoadingIcon, RecordIcon, StopIcon } from "~/components/ui/icons";
import { recording, useRecording } from "~/features/recording/recording";
import { useI18n } from "~/i18n";
import { cn } from "~/utils/cn";
import { formatTime } from "~/utils/format";

function Elapsed() {
  const [length, setLength] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setLength(recording.getLength()), 200);
    return () => clearInterval(timer);
  }, []);
  return <span className="tabular-nums">{formatTime(length)}</span>;
}

export function RecordButton({ onStart }: { onStart: () => void }) {
  const { t } = useI18n();
  const phase = useRecording((state) => state.phase);
  if (!recording.isSupported()) return null;
  const active = phase === "recording";
  const preparing = phase === "preparing";
  const label = active ? t.freePlay.stopRecording : preparing ? t.listen.preparing : t.freePlay.record;
  return (
    <Button variant="secondary" size="sm" disabled={preparing} onClick={active ? () => void recording.finish() : onStart} aria-label={label} title={label} className={cn("min-w-24", active && "border-danger/60 bg-danger/10")}>
      {active ? <StopIcon className="size-4.5 text-danger" /> : preparing ? <LoadingIcon className="size-4.5 animate-spin" /> : <RecordIcon className="size-4.5 text-danger" />}
      {active ? <Elapsed /> : !preparing && t.freePlay.record}
    </Button>
  );
}
