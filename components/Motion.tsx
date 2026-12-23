'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

declare global { interface Window { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void } }
export function track(event: 'lead' | 'chat', label: string) {
  window.gtag?.('event', event === 'lead' ? 'generate_lead' : 'contact_chat', { label });
  window.fbq?.('track', event === 'lead' ? 'Lead' : 'Contact', { content_name: label });
}

/** One shared listener for reveals, counters, magnetic buttons and parallax. */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = (t: HTMLElement) => {
      if (t.classList.contains('in')) return;
      io.unobserve(t); t.classList.add('in');
      const to = Number(t.dataset.count);
      if (to && !still) {
        const s = performance.now();
        const f = (n: number) => { const p = Math.min(1, (n - s) / 1400); t.textContent = String(Math.round(to * (1 - (1 - p) ** 4))); if (p < 1) requestAnimationFrame(f); };
        requestAnimationFrame(f);
      }
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && show(e.target as HTMLElement)), { rootMargin: '0px 0px -6% 0px' });
    const seen = new WeakSet<Element>();
    const scan = () => document.querySelectorAll('[data-reveal],[data-count]').forEach((n) => { if (!seen.has(n)) { seen.add(n); io.observe(n); } });
    scan();
    const mo = new MutationObserver(scan); mo.observe(document.body, { childList: true, subtree: true });

    let raf = 0;
    const par = () => { raf = 0; document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((n) => { const r = n.parentElement!.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) n.style.setProperty('--py', `${(((r.top + r.height / 2) / innerHeight - 0.5) * -7).toFixed(2)}%`); }); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(par); };
    // Anything already scrolled past is shown too, however fast the visitor scrolls.
    let wait = 0;
    const catchUp = () => { wait = 0; document.querySelectorAll<HTMLElement>('[data-reveal]:not(.in),[data-count]:not(.in)').forEach((n) => { if (n.getBoundingClientRect().top < innerHeight * 0.9) show(n); }); };
    const moved = () => { document.documentElement.classList.toggle('moved', scrollY > 260); if (!wait) wait = window.setTimeout(catchUp, 120); }; moved(); addEventListener('scroll', moved, { passive: true });
    if (!still) { addEventListener('scroll', onScroll, { passive: true }); par(); }
    return () => { io.disconnect(); mo.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('scroll', moved); cancelAnimationFrame(raf); clearTimeout(wait); };
  }, [path]);

  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur: HTMLElement | null = null;
    const over = (e: PointerEvent) => {
      const m = (e.target as Element).closest?.<HTMLElement>('[data-magnet]') ?? null;
      if (m && m !== cur) { const r = m.getBoundingClientRect(); m.dataset.from = e.clientX < r.left + r.width / 2 ? 'left' : 'right'; }
      if (cur && cur !== m) { cur.style.removeProperty('--mx'); cur.style.removeProperty('--my'); }
      cur = m;
    };
    const move = (e: PointerEvent) => { if (!cur) return; const r = cur.getBoundingClientRect(); cur.style.setProperty('--mx', `${((e.clientX - r.left - r.width / 2) * 0.14).toFixed(1)}px`); cur.style.setProperty('--my', `${((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1)}px`); };
    const click = (e: MouseEvent) => { const a = (e.target as Element).closest?.<HTMLElement>('[data-track]'); if (a) track('chat', a.dataset.track!); };
    if (fine) { document.addEventListener('pointerover', over); document.addEventListener('pointermove', move, { passive: true }); }
    document.addEventListener('click', click);
    return () => { document.removeEventListener('pointerover', over); document.removeEventListener('pointermove', move); document.removeEventListener('click', click); };
  }, []);
  return null;
}
