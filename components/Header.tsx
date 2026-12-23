'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Mark, Wordmark } from './Logo';
import { Btn } from './Btn';

const NAV = [['/services', 'Services'], ['/projects', 'Projects'], ['/courses', 'Courses'], ['/tools', 'Planner'], ['/journal', 'Journal'], ['/about', 'Our story']] as const;

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = 'hidden';
    const main = document.getElementById('main'); main?.setAttribute('inert', '');
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); }
      if (e.key === 'Tab') {
        const f = [btn.current!, ...panel.current!.querySelectorAll<HTMLElement>('a,button')]; const i = f.indexOf(document.activeElement as HTMLElement);
        const n = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i + 1) % f.length; e.preventDefault(); f[n].focus();
      }
    };
    addEventListener('keydown', key);
    return () => { document.documentElement.style.overflow = ''; main?.removeAttribute('inert'); removeEventListener('keydown', key); };
  }, [open]);
  const on = (h: string) => path === h || path.startsWith(h + '/');
  return (
    <header className={`top ${solid || open ? 'is-solid' : ''}`}>
      <div className="wrap top-in">
        <Link href="/" className="brand" aria-label="Square Feet Design Studio, home"><Mark /><Wordmark /></Link>
        <nav className="nav" aria-label="Main">{NAV.map(([h, t]) => <Link key={h} href={h} aria-current={on(h) ? 'page' : undefined}>{t}</Link>)}</nav>
        <Btn href="/contact" className="top-cta">Book a consultation</Btn>
        <button ref={btn} className="burger" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className="sr">{open ? 'Close menu' : 'Open menu'}</span><i /><i />
        </button>
      </div>
      <div id="menu" ref={panel} className={`menu ${open ? 'is-open' : ''}`} inert={!open}>
        <nav className="wrap" aria-label="Menu">
          {NAV.map(([h, t], i) => <Link key={h} href={h} style={{ ['--i' as string]: i }} aria-current={on(h) ? 'page' : undefined}>{t}</Link>)}
          <Btn href="/contact">Book a consultation</Btn>
        </nav>
      </div>
    </header>
  );
}
