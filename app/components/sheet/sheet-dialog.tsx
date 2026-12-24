import { Dialog } from "~/components/ui/dialog";
import type { Hand, PianoSong } from "~/features/songs/song-schema";
import { SheetContent } from "./sheet-content";

interface SheetDialogProps {
  song: PianoSong;
  initialHand: Hand;
  onClose: () => void;
}

export function SheetDialog({ song, initialHand, onClose }: SheetDialogProps) {
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()} title={song.title} size="wide">
      <SheetContent song={song} initialHand={initialHand} />
    </Dialog>
  );
}
