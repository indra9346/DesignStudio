import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CtaBand, Page, PageHead } from '@/components/Bits';
import { ProjectGrid } from '@/components/ProjectGrid';
import { getProjects } from '@/lib/db';
export const metadata: Metadata = { title: 'Projects: elevations, interiors and 3D renders', description: 'Home elevations, bedrooms, interiors and 3D renders designed by Square Feet Design Studio.', alternates: { canonical: '/projects' } };
export default async function Projects() { const p = await getProjects(); return <Page><PageHead title="More than an elevation, it’s an identity"><p>Designs from our studio, with the drawings behind them.</p></PageHead><section className="wrap sec first"><Suspense fallback={<div className="skel" />}><ProjectGrid projects={p} /></Suspense></section><CtaBand /></Page>; }
