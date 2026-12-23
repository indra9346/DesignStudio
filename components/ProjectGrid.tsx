'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { startTransition, useState, ViewTransition } from 'react';
import type { Project } from '@/lib/types';
import { RATIO } from '@/lib/ratio';
import { LiquidTabs } from './LiquidTabs';

export const CATS = ['All', 'Elevations', 'Interiors', 'Kitchens', 'Bedrooms', '3D Renders'];
export function ProjectCard({ p }: { p: Project }) {
  const [r, setR] = useState(RATIO[p.cover] ?? 1.2);
  return (
    <Link href={`/projects/${p.slug}`} className="card cell" style={{ ['--r' as string]: r }} transitionTypes={['nav-forward']}>
      <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
        <div className="card-pic"><Image src={p.cover} alt={p.coverAlt} fill sizes="(max-width: 760px) 92vw, 42vw" onLoad={(e) => { const i = e.currentTarget; if (!RATIO[p.cover] && i.naturalHeight) setR(i.naturalWidth / i.naturalHeight); }} /></div>
      </ViewTransition>
      <div className="card-cap"><h3>{p.title}</h3><p>{p.category.filter((c) => c !== '3D Renders').join(', ') || '3D Renders'}</p></div>
    </Link>
  );
}
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const q = useSearchParams().get('type');
  const [cat, setCat] = useState(CATS.find((c) => c.toLowerCase() === q?.toLowerCase()) ?? 'All');
  const list = cat === 'All' ? projects : projects.filter((p) => p.category.includes(cat));
  return (
    <>
      <LiquidTabs label="Filter projects" panel="project-list" value={cat} onChange={(c) => startTransition(() => setCat(c))} items={CATS.map((c) => ({ id: c, label: c }))} />
      <div id="project-list" role="tabpanel" className="grid-projects">
        {list.map((p) => <ViewTransition key={p.slug} default="soft"><ProjectCard p={p} /></ViewTransition>)}
        {!list.length && <div className="empty"><p>No {cat.toLowerCase()} published here yet. The newest work is on our Instagram, or ask us for examples.</p><Link href="/contact" className="tlink">Ask for {cat.toLowerCase()} examples</Link></div>}
      </div>
    </>
  );
}
