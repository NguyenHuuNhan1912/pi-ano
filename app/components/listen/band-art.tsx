import type { ReactNode } from "react";
import { InstrumentArt } from "~/components/song-detail/instrument-art";
import type { BandId, RecordedId } from "~/features/audio/band";

const line = "fill-none stroke-(--string) [stroke-width:0.8]";
const dark = "fill-(--wood-dark)";
const FRETBOARD_STRINGS = [47.6, 49.2, 50.8, 52.4];

function Strings({ from, to }: { from: number; to: number }) {
  return FRETBOARD_STRINGS.map((x) => <path key={x} d={`M${x} ${from}V${to}`} className={line} />);
}

/** The body violin and cello share. */
function BowedBody() {
  return (
    <>
      <path d="M50 44C40 44 35 49 36 56C37 61 42 61 42 66C42 71 34 71 33 80C33 91 41 95 50 95S67 91 67 80C66 71 58 71 58 66C58 61 63 61 64 56C65 49 60 44 50 44Z" className="fill-(--wood)" />
      <path d="M50 44C40 44 35 49 36 56C37 61 42 61 42 66C42 71 34 71 33 80C33 91 41 95 50 95Z" className="fill-(--wood-light) opacity-35" />
      <path d="M42 63c-3 2 1 6-2 9M58 63c3 2-1 6 2 9" className="fill-none stroke-(--wood-dark) [stroke-linecap:round] [stroke-width:1.6]" />
      <path d="M47 12H53L53.5 66H46.5Z" className={dark} />
      <path d="M47.5 80H52.5L54 92Q50 95 46 92Z" className={dark} />
      <path d="M44 74H56" className="stroke-(--wood-light) [stroke-width:2.4]" />
      <circle cx={50} cy={9} r={4.5} className="fill-(--wood)" />
      <circle cx={50} cy={9} r={1.8} className={dark} />
      <path d="M43 15H57M43 20H57" className="stroke-(--wood-dark) [stroke-linecap:round] [stroke-width:2.2]" />
      <Strings from={14} to={81} />
    </>
  );
}

const ART: Record<RecordedId, ReactNode> = {
  guitar: (
    <g transform="rotate(32 50 50)">
      <path d="M50 44C39 44 33 49 35 57C37 63 28 66 28 78C28 91 38 96 50 96S72 91 72 78C72 66 63 63 65 57C67 49 61 44 50 44Z" className="fill-(--wood)" />
      <path d="M50 47C41 47 36 51 38 57C40 64 31 67 31 78C31 89 40 93 50 93S69 89 69 78C69 67 60 64 62 57C64 51 59 47 50 47Z" className="fill-(--wood-light)" />
      <circle cx={50} cy={66} r={7.5} className={dark} />
      <path d="M46.5 12H53.5V60H46.5Z" className={dark} />
      <path d="M45 -4H55L54 13H46Z" className="fill-(--wood)" />
      <path d="M43 0H57M43 5H57M43 10H57" className="stroke-(--string) [stroke-linecap:round] [stroke-width:1.8]" />
      <path d="M46.5 20H53.5M46.5 27H53.5M46.5 33.500H53.5M46.5 39.500H53.5M46.5 45H53.5" className={line} />
      <rect x={42} y={81} width={16} height={3.5} rx={1} className={dark} />
      <Strings from={12} to={82} />
    </g>
  ),
  "electric-guitar": (
    <g transform="rotate(32 50 50)">
      <path d="M44 55C40 46 31 45 31 53C31 60 35 63 33 71C30 82 33 96 47 95C53 95 57 93 62 94C71 95 72 84 68 76C65 69 69 65 68 59C67 52 60 51 57 58Z" className="fill-(--cat-vietnamese)" />
      <path d="M57 58C61 62 58 70 62 77C66 85 60 88 55 86L55 60Z" className="fill-key-white" />
      <path d="M46.5 12H53.5V62H46.5Z" className={dark} />
      <path d="M46 13L44 -3Q51 -8 57 -2L54 13Z" className="fill-(--wood-light)" />
      <path d="M43.5 0V.1M43.8 5V5.1M44.5 10V10.1" className="stroke-(--string) [stroke-linecap:round] [stroke-width:3.5]" />
      <path d="M46.5 20H53.5M46.5 27H53.5M46.5 33.500H53.5M46.5 39.500H53.5M46.5 45H53.5M46.5 50H53.5" className={line} />
      <path d="M44 67H56M44 74H56" className="stroke-key-black [stroke-linecap:round] [stroke-width:3.6]" />
      <rect x={44} y={82} width={12} height={4} rx={1} className="fill-(--string)" />
      <circle cx={63} cy={83} r={1.8} className="fill-(--string)" />
      <circle cx={62} cy={89} r={1.8} className="fill-(--string)" />
      <Strings from={12} to={83} />
    </g>
  ),
  violin: (
    <>
      <g transform="rotate(28 50 50)">
        <BowedBody />
      </g>
      <path d="M14 22L78 92" className="stroke-(--string) [stroke-width:1.6]" />
      <path d="M12 25Q42 62 75 94" className="fill-none stroke-(--wood) [stroke-linecap:round] [stroke-width:2.6]" />
      <path d="M72 91L78 97" className="stroke-(--wood-dark) [stroke-linecap:round] [stroke-width:4]" />
    </>
  ),
  cello: (
    <>
      <path d="M50 88V99" className="stroke-soft [stroke-linecap:round] [stroke-width:2]" />
      <g transform="translate(-6 -4) scale(1.12 1)">
        <BowedBody />
      </g>
    </>
  ),
  "bamboo-flute": (
    <g transform="rotate(-32 50 50)">
      <rect x={-6} y={44.5} width={112} height={11} rx={5.5} className="fill-(--bamboo)" />
      <rect x={-6} y={44.5} width={112} height={4.5} rx={2.2} className="fill-key-white opacity-30" />
      <path d="M12 44V56M36 44V56M88 44V56" className="stroke-(--wood) [stroke-linecap:round] [stroke-width:2.6]" />
      <ellipse cx={24} cy={49.5} rx={3.6} ry={2.6} className={dark} />
      {[46, 53, 60, 67, 74, 81].map((x) => <circle key={x} cx={x} cy={49.5} r={2} className={dark} />)}
      <path d="M88 56Q92 66 88 74M88 56Q84 66 85 72" className="fill-none stroke-(--cat-vietnamese) [stroke-linecap:round] [stroke-width:2]" />
    </g>
  ),
  zither: (
    <g transform="rotate(-18 50 50)">
      <path d="M-2 40Q50 24 102 42V56Q50 46 -2 66Z" className="fill-(--wood)" />
      <path d="M-2 40Q50 24 102 42V46Q50 32 -2 48Z" className="fill-(--wood-light)" />
      <path d="M-2 66Q50 46 102 56V61Q50 53 -2 73Z" className={dark} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M4 ${43 + i * 4}Q50 ${31 + i * 3} 97 ${44 + i * 2}`} className={line} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${30 + i * 8} ${40 + i * 1.8}l2.5 -5 2.5 5Z`} className="fill-key-white" />)}
    </g>
  ),
  saxophone: (
    <>
      <path d="M26 16Q30 9 40 11Q47 13 47 22L49 66Q50 82 62 82Q73 82 74 68L75 54" className="fill-none stroke-(--brass) [stroke-linecap:round] [stroke-width:9]" />
      <path d="M69 60Q71 48 64 38Q78 32 92 38Q81 47 79.5 62Z" className="fill-(--brass)" />
      <ellipse cx={78} cy={37.5} rx={14} ry={4} transform="rotate(1 78 37)" className="fill-(--brass-dark)" />
      <path d="M44 24L46 66Q47 78 55 82" className="fill-none stroke-key-white opacity-35 [stroke-linecap:round] [stroke-width:2]" />
      <path d="M28 14L17 20" className="stroke-key-black [stroke-linecap:round] [stroke-width:7]" />
      <path d="M17 20L28 14" className="stroke-soft [stroke-linecap:round] [stroke-width:1.5]" />
      {[30, 38, 46, 56, 64].map((y) => <circle key={y} cx={48} cy={y} r={3.2} className="fill-key-white stroke-(--brass-dark) [stroke-width:1.5]" />)}
      <path d="M55 30V66" className="stroke-(--brass-dark) [stroke-linecap:round] [stroke-width:2]" />
    </>
  ),
  trumpet: (
    <g transform="rotate(-14 50 50)">
      <path d="M6 42H70M30 42Q18 42 18 52T30 62H62Q74 62 74 52T64 42" className="fill-none stroke-(--brass) [stroke-linecap:round] [stroke-width:5]" />
      <path d="M66 39.500Q84 39 94 26V58Q84 45 66 44.500Z" className="fill-(--brass)" />
      <ellipse cx={94} cy={42} rx={3.5} ry={16} className="fill-(--brass-dark)" />
      <path d="M3 37V47" className="stroke-(--brass-dark) [stroke-linecap:round] [stroke-width:4]" />
      {[37, 46, 55].map((x) => (
        <g key={x}>
          <rect x={x - 3.5} y={34} width={7} height={34} rx={2} className="fill-(--brass) stroke-(--brass-dark) [stroke-width:1.2]" />
          <path d={`M${x} 34V28M${x - 3} 27H${x + 3}`} className="stroke-(--brass-dark) [stroke-linecap:round] [stroke-width:2.6]" />
        </g>
      ))}
      <path d="M10 41H60" className="stroke-key-white opacity-35 [stroke-width:1.5]" />
    </g>
  ),
  harmonica: (
    <g transform="rotate(-16 50 50)">
      <rect x={2} y={43} width={96} height={16} rx={3} className="fill-(--cat-vietnamese)" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <rect key={i} x={10 + i * 8.2} y={47} width={5.6} height={8} rx={1} className={dark} />)}
      <path d="M4 44V36Q4 30 10 30H90Q96 30 96 36V44Z" className="fill-(--string)" />
      <path d="M4 58V66Q4 72 10 72H90Q96 72 96 66V58Z" className="fill-(--string)" />
      <path d="M10 33H90" className="stroke-key-white opacity-60 [stroke-linecap:round] [stroke-width:2]" />
      <path d="M26 39H74M26 65H74" className="stroke-soft [stroke-linecap:round] [stroke-width:1.6]" />
      <path d="M10 38V38.1M90 38V38.1M10 65V65.1M90 65V65.1" className="stroke-key-black [stroke-linecap:round] [stroke-width:3.4]" />
    </g>
  ),
  harp: (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${32 + i * 5} ${[22, 26, 30, 33, 34, 33, 30, 26, 22][i]}V${86 - i * 6.3}`} className={line} />)}
      <path d="M24 14V90" className="stroke-(--brass) [stroke-linecap:round] [stroke-width:6]" />
      <path d="M24 14Q36 12 44 24T62 28T80 18" className="fill-none stroke-(--brass) [stroke-linecap:round] [stroke-width:6]" />
      <path d="M80 18L82 28L38 92H26Z" className="fill-none stroke-none" />
      <path d="M81 19L31 90" className="stroke-(--wood) [stroke-linecap:round] [stroke-width:9]" />
      <path d="M81 19L31 90" className="stroke-(--wood-light) [stroke-linecap:round] [stroke-width:2]" />
      <path d="M18 93H42" className="stroke-(--wood-dark) [stroke-linecap:round] [stroke-width:6]" />
      <circle cx={24} cy={12} r={5} className="fill-(--brass-dark)" />
    </>
  ),
  accordion: (
    <>
      <path d="M32 24L68 20V82L32 78Z" className="fill-(--cat-vietnamese)" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${35 + i * 6} ${23 - i * 0.6}V${79 + i * 0.6}`} className="stroke-key-black opacity-55 [stroke-width:2.4]" />)}
      <rect x={8} y={20} width={24} height={62} rx={5} className={dark} />
      <rect x={68} y={16} width={24} height={70} rx={5} className={dark} />
      <rect x={76} y={21} width={14} height={60} rx={1.5} className="fill-key-white" />
      {[1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M76 ${21 + i * 7.5}H90`} className="stroke-key-seam [stroke-width:1]" />)}
      {[1, 2, 4, 5, 6].map((i) => <rect key={i} x={76} y={19 + i * 7.5} width={8} height={4} className="fill-key-black" />)}
      {[0, 1, 2, 3, 4, 5].flatMap((row) => [0, 1, 2].map((column) => <circle key={`${row}-${column}`} cx={14 + column * 6} cy={29 + row * 9} r={1.9} className="fill-(--brass)" />))}
    </>
  ),
  organ: (
    <>
      {[14, 24, 34, 44, 56, 66, 76, 86].map((x, i) => {
        const top = [30, 22, 14, 6, 6, 14, 22, 30][i];
        return (
          <g key={x}>
            <path d={`M${x - 4} ${top}H${x + 4}V62L${x} 70L${x - 4} 62Z`} className="fill-(--string)" />
            <path d={`M${x - 2.5} ${top + 2}V60`} className="stroke-key-white opacity-60 [stroke-width:1.5]" />
            <path d={`M${x - 2.5} 58H${x + 2.5}`} className="stroke-key-black [stroke-width:2.2]" />
          </g>
        );
      })}
      <path d="M6 66H94V94H6Z" className="fill-(--wood)" />
      <path d="M6 66H94V70H6Z" className="fill-(--wood-light)" />
      <rect x={24} y={75} width={52} height={7} className="fill-key-white" />
      <path d="M30.5 75V82M37 75V82M43.5 75V82M50 75V82M56.5 75V82M63 75V82M69.5 75V82" className="stroke-key-black [stroke-width:2]" />
      <path d="M20 88H80" className="stroke-(--wood-dark) [stroke-linecap:round] [stroke-width:3]" />
    </>
  ),
};

export function BandArt({ id, className }: { id: BandId; className?: string }) {
  if (id === "piano") return <InstrumentArt id="grand-piano" className={className} />;
  return (
    <svg viewBox="-4 -4 108 108" className={className} aria-hidden>
      {ART[id]}
    </svg>
  );
}
