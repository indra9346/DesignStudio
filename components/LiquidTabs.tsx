'use client';
import { useEffect, useId, useLayoutEffect, useRef } from 'react';

const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;
/** Tabs whose gold pill stretches and pours into the next choice. */
export function LiquidTabs({ items, value, onChange, label, panel }: { items: { id: string; label: string }[]; value: string; onChange: (id: string) => void; label: string; panel?: string }) {
  const box = useRef<HTMLDivElement>(null), pill = useRef<HTMLSpanElement>(null);
  const prev = useRef<{ l: number; w: number } | null>(null);
  const id = useId();
  useIso(() => {
    const place = (animate: boolean) => {
      const a = box.current?.querySelector<HTMLElement>('[aria-selected=true]'); const p = pill.current; if (!a || !p) return;
      const l = a.offsetLeft, w = a.offsetWidth, t = a.offsetTop, h = a.offsetHeight, o = prev.current;
      p.style.cssText = `left:${l}px;width:${w}px;top:${t}px;height:${h}px;opacity:1`;
      if (animate && o && o.l !== l && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const L = Math.min(o.l, l), R = Math.max(o.l + o.w, l + w);
        p.animate([{ left: `${o.l}px`, width: `${o.w}px`, borderRadius: '99px' }, { left: `${L}px`, width: `${R - L}px`, borderRadius: '40px', offset: 0.45 }, { left: `${l}px`, width: `${w}px`, borderRadius: '99px' }], { duration: 620, easing: 'cubic-bezier(.6,.05,.2,1)' });
      }
      prev.current = { l, w };
    };
    place(true);
    const ro = new ResizeObserver(() => place(false)); ro.observe(box.current!);
    return () => ro.disconnect();
  }, [value, items.length]);
  const key = (e: React.KeyboardEvent) => {
    const i = items.findIndex((x) => x.id === value); const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    e.preventDefault(); const n = items[(i + d + items.length) % items.length]; onChange(n.id);
    requestAnimationFrame(() => box.current?.querySelector<HTMLElement>('[aria-selected=true]')?.focus());
  };
  return (
    <div className="tabs-scroll"><div className="tabs" role="tablist" aria-label={label} ref={box} onKeyDown={key}>
      <span className="tabs-pill" ref={pill} />
      {items.map((x) => <button key={x.id} id={`${id}-${x.id}`} role="tab" type="button" aria-selected={x.id === value} aria-controls={panel} tabIndex={x.id === value ? 0 : -1} onClick={() => onChange(x.id)}>{x.label}</button>)}
    </div></div>
  );
}
