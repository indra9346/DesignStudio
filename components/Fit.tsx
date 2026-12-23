'use client';
import Image from 'next/image';
import { useState } from 'react';
import { RATIO } from '@/lib/ratio';

/** A picture box that always takes the picture's own shape, so nothing is cropped. */
export function Fit({ src, alt, className = '', sizes, priority }: { src: string; alt: string; className?: string; sizes: string; priority?: boolean }) {
  const [r, setR] = useState(RATIO[src] ?? 1.3);
  return <div className={`fit ${className}`} style={{ ['--r' as string]: r }}><Image src={src} alt={alt} fill sizes={sizes} priority={priority} onLoad={(e) => { const i = e.currentTarget; if (!RATIO[src] && i.naturalHeight) setR(i.naturalWidth / i.naturalHeight); }} /></div>;
}
