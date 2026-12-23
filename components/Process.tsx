'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const STEPS = [
  { t: 'Discover', d: 'We begin with your plot, your family and the way you live. Dimensions, direction, budget and references go into one clear brief.', img: '/img/b-desk.webp', alt: 'Drafting table with rolled drawings and a white house model' },
  { t: 'Design', d: 'The first lines. Massing, proportion and layout are worked out as drawings while changes are still easy.', img: '/img/elevation-ink.webp', alt: 'Blue line drawing of a two-storey house' },
  { t: 'Detail', d: 'AutoCAD sheets fix every level, material and inch. SketchUp and rendering show you the same thing in three dimensions.', img: '/img/corner-2d-front.webp', alt: 'Dimensioned 2D elevation with material notes' },
  { t: 'Build', d: 'The drawing goes to site and the people who made it stay with it, checking the work against the sheet.', img: '/img/b-site.webp', alt: 'House under construction under a clear sky' },
  { t: 'Deliver', d: 'Doors open. The home you approved on paper, ready to be lived in.', img: '/img/side-day.webp', alt: 'The finished house in morning light' },
];
export function Process() {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setI(Number((e.target as HTMLElement).dataset.i))), { rootMargin: '-48% 0px -48% 0px' });
    refs.current.forEach((r) => r && io.observe(r)); return () => io.disconnect();
  }, []);
  return (
    <div className="proc">
      <div className="proc-stage" aria-hidden="true"><div className="proc-frame">
        {STEPS.map((s, n) => <div key={s.t} className={`proc-img ${n <= i ? 'on' : ''}`}><Image src={s.img} alt="" fill sizes="(max-width: 900px) 1px, 55vw" /></div>)}
        <span className="proc-bar" style={{ transform: `scaleY(${(i + 1) / STEPS.length})` }} />
      </div></div>
      <ol className="proc-list">{STEPS.map((s, n) => (
        <li key={s.t} data-i={n} ref={(r) => { refs.current[n] = r; }} className={n === i ? 'on' : ''}>
          <span className="num">{String(n + 1).padStart(2, '0')}</span><h3>{s.t}</h3><p>{s.d}</p>
          <div className="proc-inline"><Image src={s.img} alt={s.alt} fill sizes="(max-width: 900px) 92vw, 1px" /></div>
        </li>))}</ol>
    </div>
  );
}
