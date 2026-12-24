import { keyLabelFor, type KeyLayout } from "~/features/piano/key-map";
import type { KeyStateStore } from "~/features/piano/key-state-store";
import type { KeyboardLayout } from "~/features/piano/keyboard-layout";
import { useI18n } from "~/i18n";
import { pitchLabel, pitchName } from "~/utils/pitch";
import { PianoKey } from "./piano-key";
import { usePianoPointer } from "./use-piano-pointer";
import "./piano-keyboard.css";

interface PianoKeyboardProps {
  layout: KeyboardLayout;
  store: KeyStateStore;
  onPress: (midi: number) => void;
  onRelease: (midi: number) => void;
  showLabels?: boolean;
  showFingers?: boolean;
  keyLayout: KeyLayout;
  /** Shows computer-key hints counted from this note. */
  hintBase?: number | null;
}

export function PianoKeyboard({ layout, store, onPress, onRelease, showLabels = false, showFingers = false, keyLayout, hintBase = null }: PianoKeyboardProps) {
  const { t, language } = useI18n();
  const pointer = usePianoPointer({ press: onPress, release: onRelease });
  const percent = (units: number) => `${(units / layout.whiteCount) * 100}%`;

  // Only C carries its octave number, as a landmark.
  const labelOf = (midi: number) => (midi % 12 === 0 ? pitchLabel(midi, language) : pitchName(midi, language));

  return (
    <div className="piano-keyboard" role="group" aria-label={t.player.keyboard} onContextMenu={(event) => event.preventDefault()} {...pointer}>
      {layout.keys.map(({ midi, black, x, width }) => (
        <PianoKey
          key={midi}
          midi={midi}
          black={black}
          left={percent(x)}
          width={percent(width)}
          store={store}
          label={showLabels && !black ? labelOf(midi) : undefined}
          showFinger={showFingers}
          hint={hintBase === null ? undefined : keyLabelFor(keyLayout, midi, hintBase)}
        />
      ))}
    </div>
  );
}
