'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { Btn } from './Btn';

const REST = 0.05; // resting lean, so the cord sits just off centre

function Headline({ solid }: { solid?: boolean }) {
  const T = solid ? 'h1' : 'div';
  return <T className={`hero-title ${solid ? 'is-solid' : 'is-draft'}`} aria-hidden={solid ? undefined : true}><span>Every Sq Ft,</span> <span>A Masterpiece</span></T>;
}

/** A plumb bob on a cord. Left of the cord is the finished house, right of it is the drawing. */
export function PlumbHero() {
  const root = useRef<HTMLElement>(null);
  const built = useRef<HTMLDivElement>(null);
  const solid = useRef<HTMLDivElement>(null);
  const draft = useRef<HTMLDivElement>(null);
  const cord = useRef<HTMLDivElement>(null);
  const bob = useRef<HTMLButtonElement>(null);
  const kick = useRef<() => void>(() => {});

  useEffect(() => {
    const el = root.current!, b = bob.current!;
    let W = 0, H = 0, px = 0, L = 0, sx = 0, sy = 0;
    const py = -30;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let th = still ? REST : -1.25, om = 0, raf = 0, last = 0, awake = performance.now(), held = false, visible = true;
    const measure = () => { W = el.clientWidth; H = el.clientHeight; px = W * (W < 760 ? 0.6 : 0.56); L = H * (W < 760 ? 0.5 : 0.62); const a = el.getBoundingClientRect(), s = solid.current!.getBoundingClientRect(); sx = s.left - a.left; sy = s.top - a.top; paint(); };
    const paint = () => {
      const t = Math.tan(Math.max(-1.5, Math.min(1.5, th)));
      const x0 = px - py * t, x1 = px + (H - py) * t;
      const clip = (dx: number, dy: number) => `polygon(-9999px ${-dy}px, ${(x0 - dx).toFixed(1)}px ${-dy}px, ${(x1 - dx).toFixed(1)}px ${H - dy}px, -9999px ${H - dy}px)`;
      built.current!.style.clipPath = clip(0, 0); solid.current!.style.clipPath = clip(sx, sy);
      draft.current!.style.clipPath = `polygon(9999px ${-sy}px, ${(x0 - sx).toFixed(1)}px ${-sy}px, ${(x1 - sx).toFixed(1)}px ${H - sy}px, 9999px ${H - sy}px)`;
      cord.current!.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${-th}rad)`;
      cord.current!.style.height = `${L}px`;
    };
    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016); last = now;
      if (!held) {
        const k = 3.1, d = th - REST;
        // Swings freely, then eases to a small sway, then hangs still like a real plumb line.
        const idle = (now - awake) / 1000;
        const target = idle < 9 ? 0.09 : 0;
        const e = Math.sqrt(d * d + (om * om) / k);
        const damp = e > target ? 0.34 : -0.1;
        om += (-k * Math.sin(d) - damp * om) * dt; th += om * dt;
        // A hard throw reaches the end of the cord and falls back; it never loops over the top.
        if (Math.abs(th) > 1.3) { th = Math.sign(th) * 1.3; om *= -0.3; }
        if (idle > 9 && Math.abs(om) < 0.004 && Math.abs(d) < 0.004) { th = REST; paint(); raf = 0; return; }
      }
      paint(); raf = requestAnimationFrame(step);
    };
    const run = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(step); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const angle = (e: PointerEvent) => { const r = el.getBoundingClientRect(); return Math.max(-1.35, Math.min(1.35, Math.atan2(e.clientX - r.left - px, Math.max(20, e.clientY - r.top - py)))); };
    let la = 0, lt = 0;
    const down = (e: PointerEvent) => { held = true; b.setPointerCapture(e.pointerId); la = angle(e); lt = e.timeStamp; om = 0; el.classList.add('is-held'); if (!still) run(); };
    const move = (e: PointerEvent) => {
      if (!held) return;
      const a = angle(e), dt = (e.timeStamp - lt) / 1000;
      if (dt > 0) om = om * 0.6 + ((a - la) / dt) * 0.4;
      th = a; la = a; lt = e.timeStamp; if (still) paint();
    };
    const up = () => { if (!held) return; held = false; om = still ? 0 : Math.max(-3.4, Math.min(3.4, om)); awake = performance.now(); el.classList.remove('is-held'); if (!still) run(); };
    b.addEventListener('pointerdown', down); b.addEventListener('pointermove', move); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
    kick.current = () => { awake = performance.now(); if (still) { th = th > 0 ? -0.6 : 0.6; paint(); } else { om += th > REST ? -2.6 : 2.6; run(); } };
    const ro = new ResizeObserver(measure); ro.observe(el);
    const io = new IntersectionObserver(([x]) => { visible = x.isIntersecting; if (visible && !still) run(); else stop(); }); io.observe(el);
    measure(); document.fonts?.ready.then(measure); el.classList.add('is-live'); if (!still) run();
    return () => { stop(); ro.disconnect(); io.disconnect(); b.removeEventListener('pointerdown', down); b.removeEventListener('pointermove', move); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up); };
  }, []);

  return (
    <section className="hero" ref={root} aria-label="Square Feet Design Studio">
      <div className="hero-pic"><Image src="/img/elevation-ink.webp" alt="" fill priority sizes="100vw" quality={75} /></div>
      <div className="hero-pic hero-built" ref={built}><Image src="/img/side-day.webp" alt="A two-storey house designed by the studio, in morning light" fill priority sizes="100vw" quality={82} /></div>
      <div className="hero-shade" />
      <div className="hero-copy wrap">
        <div className="hero-titles">
          <div ref={draft}><Headline /></div>
          <div className="hero-solid" ref={solid}><Headline solid /></div>
        </div>
        <div className="hero-foot">
          <p>Architecture, interiors, construction and training, by two women with one strong vision.</p>
          <div className="btns"><Btn href="/contact">Start your project</Btn><Btn href="/courses" kind="line">Explore courses</Btn></div>
        </div>
      </div>
      <div className="cord" ref={cord}>
        <button className="bob" ref={bob} type="button" aria-label="Swing the plumb bob to compare the drawing with the finished house"
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kick.current(); } }}>
          <svg viewBox="0 0 80 190" aria-hidden="true">
            <defs>
              <linearGradient id="b1" x1="0" x2="1"><stop stopColor="#4a3410" /><stop offset=".2" stopColor="#c9a24b" /><stop offset=".36" stopColor="#fff0c2" /><stop offset=".52" stopColor="#d9b25c" /><stop offset=".82" stopColor="#7d5a1c" /><stop offset="1" stopColor="#d6ae58" /></linearGradient>
              <linearGradient id="b2" x1="0" x2="1"><stop stopColor="#333" /><stop offset=".35" stopColor="#e9e6df" /><stop offset="1" stopColor="#4c4a46" /></linearGradient>
              <pattern id="b3" width="3.4" height="6" patternUnits="userSpaceOnUse"><path d="M0 0V6" stroke="#5b4212" strokeWidth="1.3" /></pattern>
            </defs>
            <path d="M40 0V16" stroke="#e8c97a" strokeWidth="2" />
            <rect x="33" y="12" width="14" height="9" rx="2" fill="url(#b1)" /><rect x="26" y="20" width="28" height="13" rx="2" fill="url(#b1)" /><rect x="26" y="21" width="28" height="11" fill="url(#b3)" opacity=".7" />
            <path d="M31 33h18v9H31z" fill="url(#b1)" />
            <path d="M31 41C15 47 6 60 7 76c2 26 21 58 28 84h10c7-26 26-58 28-84 1-16-8-29-24-35z" fill="url(#b1)" />
            <path d="M35 160h10l-5 26z" fill="url(#b2)" />
          </svg>
        </button>
      </div>
      <p className="hero-hint" aria-hidden="true">Pull the plumb bob</p>
    </section>
  );
}
