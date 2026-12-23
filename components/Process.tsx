'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const STEPS = [
  { t: 'Discover', d: 'Your plot, family, budget and references go into one clear brief.', img: '/img/b-desk.webp' },
  { t: 'Design', d: 'Massing, proportion and layout are drawn while changes are still easy.', img: '/img/elevation-ink.webp' },
  { t: 'Detail', d: 'AutoCAD sheets fix every level and material. SketchUp and renders show it in 3D.', img: '/img/corner-2d-front.webp' },
  { t: 'Build', d: 'The people who drew it check the work on site against the sheet.', img: '/img/b-site.webp' },
  { t: 'Deliver', d: 'Doors open. The home you approved on paper, ready to be lived in.', img: '/img/side-day.webp' },
];

/** Plays through the five steps once when it comes into view, then waits for the visitor. */
export function Process() {
  const [i, setI] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const auto = useRef(true);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let t: ReturnType<typeof setInterval> | undefined;
    const stop = () => { clearInterval(t); t = undefined; };
    const io = new IntersectionObserver(([e]) => {
      stop();
      if (!e.isIntersecting || !auto.current) return;
      t = setInterval(() => setI((n) => {
        if (!auto.current || n >= STEPS.length - 1) { auto.current = false; stop(); return n; }
        return n + 1;
      }), 2200);
    }, { threshold: 0.4 });
    io.observe(box.current!);
    return () => { stop(); io.disconnect(); };
  }, []);
  const pick = (n: number) => { auto.current = false; setI(n); };
  return (
    <div className="proc" ref={box}>
      <div className="proc-frame" aria-hidden="true">
        {STEPS.map((s, n) => <div key={s.t} className={`proc-img ${n <= i ? 'on' : ''}`}><Image src={s.img} alt="" fill sizes="(max-width: 900px) 92vw, 50vw" /></div>)}
      </div>
      <ol className="proc-list">{STEPS.map((s, n) => (
        <li key={s.t} className={n === i ? 'on' : ''}>
          <button type="button" aria-current={n === i ? 'step' : undefined} onClick={() => pick(n)} onPointerEnter={(e) => e.pointerType === 'mouse' && pick(n)} onFocus={(e) => e.currentTarget.matches(':focus-visible') && pick(n)}>
            <span className="num">{String(n + 1).padStart(2, '0')}</span><span><b>{s.t}</b>{s.d}</span>
          </button>
        </li>))}</ol>
    </div>
  );
}
