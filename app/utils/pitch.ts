import type { Language } from "~/i18n/localized";

const NAMES: Record<Language, string[]> = {
  vi: ["Đô", "Đô♯", "Rê", "Rê♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"],
  en: ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"],
};

export function isBlackKey(midi: number): boolean {
  return [1, 3, 6, 8, 10].includes(midi % 12);
}

export function pitchName(midi: number, language: Language): string {
  return NAMES[language][midi % 12];
}

/** Name and octave, such as C4 or Đô4. */
export function pitchLabel(midi: number, language: Language): string {
  return `${pitchName(midi, language)}${Math.floor(midi / 12) - 1}`;
}

export function midiToFrequency(midi: number): number {
  return 440 * 2 ** ((midi - 69) / 12);
}
