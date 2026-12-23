'use client';
import Image from 'next/image';
import { useState } from 'react';
import type { Compare } from '@/lib/types';

export function CompareSlider({ c, ratio, sizes = '(max-width: 1200px) 100vw, 1100px' }: { c: Compare; ratio?: string; sizes?: string }) {
  const [v, setV] = useState(50);
  return (
    <figure className="cmp" style={{ ['--v' as string]: `${v}%`, aspectRatio: ratio }}>
      <Image src={c.after} alt={`${c.title}: ${c.afterLabel}`} fill sizes={sizes} />
      <div className="cmp-top"><Image src={c.before} alt={`${c.title}: ${c.beforeLabel}`} fill sizes={sizes} /></div>
      <span className="cmp-tag cmp-l" style={{ opacity: v > 14 ? 1 : 0 }}>{c.beforeLabel}</span><span className="cmp-tag cmp-r" style={{ opacity: v < 86 ? 1 : 0 }}>{c.afterLabel}</span>
      <i className="cmp-line" aria-hidden="true"><b /></i>
      <input type="range" min={0} max={100} step={0.5} value={v} onChange={(e) => setV(+e.target.value)} aria-label={`${c.title}. Slide between ${c.beforeLabel} and ${c.afterLabel}`} aria-valuetext={`${Math.round(v)}% ${c.beforeLabel}`} />
    </figure>
  );
}
