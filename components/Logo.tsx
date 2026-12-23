import { useId } from 'react';
// The studio's mark, traced from its logo as single strokes so it can be drawn like a floor plan.
const LINES = [
  'M259 640V53H636', 'M617 35V185', 'M527 53V622H148', 'M547 141H617', 'M398 53V343H259', 'M417 224H527', 'M259 454H527',
  'M345 454V622', 'M167 640V492', 'M167 536H259', 'M218 224H78V454H218', 'M168 224V343H218', 'M568 224H710V454H568', 'M568 340H619V454',
];
export function Mark({ draw = false, className = '' }: { draw?: boolean; className?: string }) {
  const id = 'gold' + useId().replace(/[^a-z0-9]/gi, '');
  return (
    <svg className={`mark ${draw ? 'mark-draw' : ''} ${className}`} viewBox="50 25 690 625" aria-hidden="true">
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="60" y1="40" x2="720" y2="640"><stop stopColor="#e8c97a" /><stop offset=".45" stopColor="#c9a24b" /><stop offset=".7" stopColor="#f0d895" /><stop offset="1" stopColor="#c9a24b" /></linearGradient></defs>
      <g fill="none" stroke={`url(#${id})`} strokeWidth="37">{LINES.map((d, i) => <path key={i} d={d} pathLength={1} style={{ ['--i' as string]: i }} />)}</g>
    </svg>
  );
}
export function Wordmark() {
  return <span className="wordmark"><b>Square Feet</b><small>Design Studio</small></span>;
}
