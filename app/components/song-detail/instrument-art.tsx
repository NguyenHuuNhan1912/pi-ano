import type { ReactNode } from "react";
import type { InstrumentId } from "~/services/storage-schema";

const wood = "fill-key-black";
const edge = "fill-none stroke-soft [stroke-width:1.5]";
const leg = "fill-none stroke-soft [stroke-width:4] [stroke-linecap:round]";

function KeyRow({ x, y, count, size, height }: { x: number; y: number; count: number; size: number; height: number }) {
  return (
    <g>
      <rect x={x} y={y} width={count * size} height={height} rx={1.5} className="fill-key-white stroke-key-seam" />
      {Array.from({ length: count - 1 }, (_, i) => (
        <path key={i} d={`M${x + (i + 1) * size} ${y}v${height}`} className="stroke-key-seam" />
      ))}
      {Array.from({ length: count - 1 }, (_, i) => i)
        .filter((i) => i % 7 !== 2 && i % 7 !== 6)
        .map((i) => (
          <rect key={i} x={x + (i + 1) * size - size * 0.3} y={y} width={size * 0.6} height={height * 0.6} className={wood} />
        ))}
    </g>
  );
}

function UprightBody() {
  return (
    <>
      <rect x={22} y={10} width={116} height={88} rx={4} className={wood} />
      <rect x={22} y={10} width={116} height={88} rx={4} className={edge} />
      <path d="M16 46H144V66H16Z" className={wood} />
      <path d="M16 46H144V66H16Z" className={edge} />
      <KeyRow x={24} y={49} count={14} size={8} height={14} />
      <path d="M32 66V98 M128 66V98" className={leg} />
      <path d="M70 94H76 M84 94H90" className="stroke-hand-right [stroke-width:4] [stroke-linecap:round]" />
    </>
  );
}

const ART: Record<InstrumentId, ReactNode> = {
  // Side view with the lid open.
  "grand-piano": (
    <>
      <path d="M40 46 C70 40 92 14 146 8 C150 20 146 34 138 46Z" className={wood} />
      <path d="M40 46 C70 40 92 14 146 8 C150 20 146 34 138 46Z" className={edge} />
      <path d="M112 46 L122 24" className={edge} />
      <path d="M22 46H146V62Q146 66 142 66H26Q22 66 22 62Z" className={wood} />
      <path d="M22 46H146V62Q146 66 142 66H26Q22 66 22 62Z" className={edge} />
      <KeyRow x={16} y={52} count={9} size={6} height={9} />
      <path d="M34 66 L36 98 M132 66 L130 98 M82 66V92 M76 94H88" className="fill-none stroke-soft [stroke-width:4] [stroke-linecap:round]" />
    </>
  ),
  // The grand in white, lid open, catching the light.
  "bright-piano": (
    <>
      <path d="M40 46 C70 40 92 14 146 8 C150 20 146 34 138 46Z" className="fill-key-white stroke-soft [stroke-width:1.5]" />
      <path d="M112 46 L122 24" className="stroke-key-black [stroke-width:1.5]" />
      <rect x={22} y={46} width={124} height={20} rx={4} className="fill-key-white stroke-soft [stroke-width:1.5]" />
      <KeyRow x={16} y={52} count={9} size={6} height={9} />
      <path d="M34 66 L36 98 M132 66 L130 98 M82 66V92 M76 94H88" className={leg} />
      <path d="M44 6V22 M36 14H52 M66 14V24 M61 19H71 M24 26V34 M20 30H28" className="stroke-hand-right [stroke-width:2.5] [stroke-linecap:round]" />
    </>
  ),
  // Felt hammers under their strings.
  "felt-piano": (
    <>
      <path d="M12 16H148 M12 23H148 M12 30H148" className={edge} />
      {[30, 62, 94, 126].map((x, i) => (
        <g key={x} transform={`translate(0 ${i === 1 ? -11 : 0})`}>
          <path d={`M${x} 66V100`} className="stroke-soft [stroke-width:5]" />
          <path d={`M${x - 12} 68 C${x - 14} 48 ${x - 7} 42 ${x} 42 C${x + 7} 42 ${x + 14} 48 ${x + 12} 68Z`} className="fill-hand-right" />
          <path d={`M${x - 5} 69 L${x} 53 L${x + 5} 69Z`} className={wood} />
        </g>
      ))}
    </>
  ),
  // Seen from the front, with a score on the stand.
  "upright-piano": (
    <>
      <UprightBody />
      <path d="M58 20H79V40H58Z M81 20H102V40H81Z" className="fill-key-white" />
      <path d="M62 26H75 M62 31H75 M62 36H71 M85 26H98 M85 31H98 M85 36H94" className="stroke-key-seam [stroke-width:1.5]" />
    </>
  ),
  // The saloon upright, candles lit.
  "honky-tonk": (
    <>
      <UprightBody />
      <path d="M60 40 C60 22 100 22 100 40 M70 40 C70 31 90 31 90 40" className="fill-none stroke-hand-right [stroke-width:2]" />
      {[36, 124].map((x) => (
        <g key={x}>
          <rect x={x - 3} y={24} width={6} height={15} className="fill-key-white" />
          <path d={`M${x} 10 C${x + 6} 17 ${x + 4} 22 ${x} 22 C${x - 4} 22 ${x - 6} 17 ${x} 10Z`} className="fill-hand-right" />
          <path d={`M${x - 7} 40H${x + 7}`} className="stroke-soft [stroke-width:3] [stroke-linecap:round]" />
        </g>
      ))}
    </>
  ),
  // A cassette with a keyboard on its label.
  "lofi-piano": (
    <>
      <rect x={14} y={12} width={132} height={84} rx={7} className={wood} />
      <rect x={14} y={12} width={132} height={84} rx={7} className={edge} />
      <rect x={26} y={20} width={108} height={52} rx={4} className="fill-hand-right" />
      <KeyRow x={32} y={24} count={12} size={8} height={15} />
      <rect x={42} y={45} width={76} height={21} rx={10.5} className={wood} />
      {[55, 105].map((x) => (
        <circle key={x} cx={x} cy={55.5} r={5.5} className="fill-key-white stroke-soft [stroke-dasharray:3_2.4] [stroke-width:3]" />
      ))}
      <path d="M44 96 L50 80H110 L116 96" className={edge} />
    </>
  ),
  // A keyboard drifting on a cloud under the moon.
  "dream-piano": (
    <>
      <path d="M118 8 A17 17 0 1 0 136 32 A15 15 0 0 1 118 8Z" className="fill-hand-right" />
      <path d="M30 14V22 M26 18H34 M62 8V14 M59 11H65 M84 24V30 M81 27H87" className="stroke-soft [stroke-width:2] [stroke-linecap:round]" />
      <path d="M30 96 C8 96 8 70 28 70 C30 58 50 56 56 64 C66 52 92 54 96 66 C108 58 124 64 124 74 C146 72 148 96 128 96Z" className="fill-hand-left opacity-60" />
      <rect x={26} y={44} width={108} height={27} rx={5} className={wood} />
      <rect x={26} y={44} width={108} height={27} rx={5} className={edge} />
      <KeyRow x={32} y={50} count={12} size={8} height={17} />
    </>
  ),
  // Strings held down by a block of felt.
  "muted-piano": (
    <>
      <rect x={12} y={12} width={136} height={84} rx={6} className={wood} />
      <rect x={12} y={12} width={136} height={84} rx={6} className={edge} />
      {[24, 36, 48, 60, 72, 84].map((y) => (
        <path key={y} d={`M20 ${y}H140`} className="stroke-key-white [stroke-width:1.6]" />
      ))}
      <rect x={82} y={16} width={26} height={76} rx={4} className="fill-hand-right" />
      <path d="M89 24V84 M95 24V84 M101 24V84" className="stroke-key-black/25 [stroke-width:1.5]" />
      {[24, 36, 48, 60, 72, 84].map((y) => (
        <circle key={y} cx={22} cy={y} r={2.6} className="fill-soft" />
      ))}
    </>
  ),
  // Seen from the front, on its stand.
  "electric-piano": (
    <>
      <path d="M40 62 L124 100 M120 62 L36 100" className="fill-none stroke-soft [stroke-width:4] [stroke-linecap:round]" />
      <rect x={10} y={26} width={140} height={38} rx={5} className={wood} />
      <rect x={10} y={26} width={140} height={38} rx={5} className={edge} />
      <KeyRow x={16} y={42} count={16} size={8} height={18} />
      <circle cx={24} cy={34} r={2.6} className="fill-hand-right" />
      <circle cx={33} cy={34} r={2.6} className="fill-soft" />
      <circle cx={42} cy={34} r={2.6} className="fill-soft" />
      <path d="M112 34H142" className="stroke-soft [stroke-width:3] [stroke-linecap:round]" />
    </>
  ),
  // An open box: the pinned cylinder, the comb and the crank.
  "music-box": (
    <>
      <path d="M26 50 L36 12 H132 L126 50Z" className={wood} />
      <path d="M26 50 L36 12 H132 L126 50Z" className={edge} />
      <rect x={22} y={50} width={108} height={46} rx={5} className={wood} />
      <rect x={22} y={50} width={108} height={46} rx={5} className={edge} />
      <rect x={32} y={60} width={78} height={14} rx={7} className="fill-hand-right" />
      {[40, 48, 53, 62, 70, 75, 84, 92, 101].map((x, i) => (
        <circle key={x} cx={x} cy={64 + (i % 3) * 3} r={1.4} className={wood} />
      ))}
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M${34 + i * 6} 77v${6 + i * 0.7}`} className="stroke-key-white [stroke-width:3]" />
      ))}
      <path d="M130 70H142V56" className="fill-none stroke-soft [stroke-width:3.5] [stroke-linecap:round] [stroke-linejoin:round]" />
      <circle cx={142} cy={53} r={5} className="fill-soft" />
    </>
  ),
};

export function InstrumentArt({ id, className }: { id: InstrumentId; className?: string }) {
  return (
    <svg viewBox="0 0 160 106" className={className} aria-hidden>
      {ART[id]}
    </svg>
  );
}
