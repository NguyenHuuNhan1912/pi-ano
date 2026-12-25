import "./mode-art.css";

const WHITE = 34;
const BLACK_AT = [0, 1, 3, 4, 5];

function Keys({ count, className }: { count: number; className?: string }) {
  return (
    <g className={className}>
      {Array.from({ length: count }, (_, i) => (
        <rect key={i} data-key={i} className="art-white" x={i * WHITE + 1} y={0} width={WHITE - 2} height={74} rx={5} />
      ))}
      {Array.from({ length: count - 1 }, (_, i) => i)
        .filter((i) => BLACK_AT.includes(i % 7))
        .map((i) => (
          <rect key={i} className="art-black" x={(i + 1) * WHITE - 10} y={0} width={20} height={44} rx={3} />
        ))}
    </g>
  );
}

/** The piano plays by itself: keys go down one after another. */
export function WatchArt() {
  return (
    <svg viewBox="0 0 238 96" className="art art-watch" aria-hidden>
      <g transform="translate(0 14)">
        <Keys count={7} />
      </g>
    </svg>
  );
}

/** A note stops above its key and waits; it moves on once the key is pressed. */
export function LearnArt() {
  return (
    <svg viewBox="0 0 340 190" className="art art-learn" aria-hidden>
      <rect className="art-note art-left art-next" x={72} y={-14} width={26} height={50} rx={6} />
      <rect className="art-note art-right art-next" x={242} y={-34} width={26} height={40} rx={6} />
      <rect className="art-note art-right art-waiting" x={174} y={52} width={26} height={62} rx={6} />
      <rect className="art-line" x={0} y={115} width={340} height={2} />
      <g transform="translate(0 118)">
        <Keys count={10} />
      </g>
      <circle className="art-ring" cx={187} cy={172} r={9} />
    </svg>
  );
}

/** The accuracy dial fills up. */
export function PracticeArt() {
  return (
    <div className="art art-practice relative grid size-24 place-items-center" aria-hidden>
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
        <circle className="art-dial" cx={50} cy={50} r={43} />
        <circle className="art-score" cx={50} cy={50} r={43} pathLength={100} />
      </svg>
      <span className="art-number text-xl font-bold tabular-nums" />
    </div>
  );
}
