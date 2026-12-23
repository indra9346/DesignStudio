import Image from 'next/image';
import Link from 'next/link';
import { ViewTransition } from 'react';
import type { Post } from '@/lib/types';
export const day = (d: string) => { const x = new Date(d + 'T00:00:00Z'); return isNaN(+x) ? '' : x.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); };
export function PostCard({ p }: { p: Post }) {
  return <Link href={`/journal/${p.slug}`} className="card post" transitionTypes={['nav-forward']}><ViewTransition name={`post-${p.slug}`} share="morph" default="none"><div className="card-pic"><Image src={p.cover} alt={p.coverAlt} fill sizes="(max-width: 760px) 92vw, 46vw" /></div></ViewTransition><div className="card-cap"><p>{p.category}</p><h2>{p.title}</h2><p>{p.excerpt}</p></div></Link>;
}
