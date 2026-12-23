'use client';
import { useState } from 'react';

const D = [
  { id: 'counter', n: 'Countertop height', v: '34 in', d: 'M96 360V275', x: 50, y: 322 },
  { id: 'back', n: 'Backsplash height', v: '24 to 30 in', d: 'M300 271V205', x: 316, y: 243 },
  { id: 'over', n: 'Overhead cabinet height', v: '24 to 30 in', d: 'M150 205V135', x: 166, y: 174 },
  { id: 'chimney', n: 'Chimney height from floor', v: '64 in', d: 'M430 360V200', x: 446, y: 328 },
  { id: 'gap', n: 'Sink to hob gap', v: '4 ft', d: 'M232 258H352', x: 266, y: 250 },
  { id: 'tall', n: 'Tall unit height', v: '7 to 7.5 ft', d: 'M628 360V126', x: 640, y: 245 },
  { id: 'fridge', n: 'Fridge cabinet width', v: '3.5 to 4 ft', d: 'M512 112H612', x: 526, y: 104 },
  { id: 'skirt', n: 'Skirting height', v: '4 in', d: 'M190 360V350', x: 200, y: 376 },
];
export function Kitchen() {
  const [s, setS] = useState('counter'); const cur = D.find((x) => x.id === s)!;
  return (
    <figure className="kit" aria-label="Interactive kitchen elevation with standard dimensions">
      <svg viewBox="36 80 694 310" role="img" aria-label={`Kitchen elevation. ${cur.n}: ${cur.v}`}>
        <g className="kit-lines"><path d="M50 360H720" /><path d="M100 275H500V283H100z" /><path d="M106 283V350H494V283M114 350V360H486V350" /><path d="M186 283V350M266 283V350M346 283V350M426 283V350M186 300H266M186 318H266" />
          <path d="M106 135H346V205H106zM186 135V205M266 135V205" /><path d="M368 135H478V178L496 200H350L368 178z" /><path d="M206 275V252Q206 240 218 240T228 250" /><path d="M364 275V270H470V275M380 270V262H412V270M426 270V262H456V270" />
          <path d="M512 126H612V360H512zM512 200H612M600 150V185M600 215V290" /></g>
        {D.map((x) => <g key={x.id} className={`dim ${s === x.id ? 'on' : ''}`} onClick={() => setS(x.id)}><path d={x.d} className="dim-hit" /><path d={x.d} className="dim-line" markerStart="url(#tick)" markerEnd="url(#tick)" /><text x={x.x} y={x.y}>{s === x.id ? x.v : ''}</text></g>)}
        <defs><marker id="tick" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M4 0V8" stroke="#c74e00" strokeWidth="1.4" /></marker></defs>
      </svg>
      <figcaption><p aria-live="polite"><b>{cur.v}</b>{cur.n}</p><div className="chips">{D.map((x) => <button key={x.id} type="button" aria-pressed={x.id === s} onClick={() => setS(x.id)}>{x.n}</button>)}</div></figcaption>
    </figure>
  );
}
const P = [
  { n: 'Studio white', c: ['#f7f7f4', '#2450c9', '#f27a1a'] }, { n: 'Warm linen', c: ['#e9ded0', '#6d7257', '#d99a46'] },
  { n: 'Walnut study', c: ['#5a4030', '#e4d8c6', '#a9762f'] }, { n: 'Coastal grey', c: ['#dfe0dc', '#41525c', '#b5653f'] },
];
export function Palette() {
  const [i, setI] = useState(0); const [a, b, c] = P[i].c;
  return (
    <figure className="pal" style={{ ['--a' as string]: a, ['--b' as string]: b, ['--c' as string]: c }}>
      <svg viewBox="0 0 600 320" role="img" aria-label={`Room coloured with the ${P[i].n} palette`}>
        <rect width="600" height="250" fill="var(--a)" /><rect y="250" width="600" height="70" fill="var(--a)" style={{ filter: 'brightness(.8)' }} />
        <path d="M430 30H560V235H430z" fill="var(--b)" opacity=".9" /><path d="M452 30V235M474 30V235M496 30V235M518 30V235M540 30V235" stroke="#0003" strokeWidth="3" />
        <ellipse cx="270" cy="285" rx="235" ry="24" fill="var(--b)" opacity=".55" />
        <path d="M110 180q0-22 22-22h236q22 0 22 22v40H110z" fill="var(--b)" /><path d="M92 200q0-16 17-16t17 16v24h248v-24q0-16 17-16t17 16v64H92z" fill="var(--b)" style={{ filter: 'brightness(.93)' }} /><path d="M104 264v14M396 264v14" stroke="var(--c)" strokeWidth="5" />
        <rect x="140" y="182" width="44" height="42" rx="6" fill="var(--c)" transform="rotate(-8 162 203)" /><rect x="318" y="184" width="42" height="40" rx="6" fill="var(--c)" transform="rotate(9 339 204)" />
        <rect x="205" y="50" width="90" height="70" fill="none" stroke="var(--c)" strokeWidth="4" /><circle cx="250" cy="86" r="19" fill="var(--c)" />
        <path d="M46 278V120M32 278h28" stroke="var(--c)" strokeWidth="4" /><path d="M28 122l10-38h16l10 38z" fill="var(--c)" />
      </svg>
      <div className="pal-bar" aria-hidden="true"><span>60%</span><span>30%</span><span>10%</span></div>
      <div className="chips">{P.map((p, n) => <button key={p.n} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{p.n}</button>)}</div>
    </figure>
  );
}
