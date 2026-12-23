import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import { CtaBand, Page, Prose } from '@/components/Bits';
import { Fit } from '@/components/Fit';
import { CompareSlider } from '@/components/CompareSlider';
import { RATIO } from '@/lib/ratio';
import { getProjects } from '@/lib/db';
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => (await getProjects()).map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params; const p = (await getProjects()).find((x) => x.slug === slug); return p ? { title: p.title, description: p.summary, alternates: { canonical: `/projects/${slug}` }, openGraph: { images: [p.cover] } } : {}; }
export default async function ProjectPage({ params }: P) {
  const { slug } = await params; const all = await getProjects(); const i = all.findIndex((x) => x.slug === slug); if (i < 0) notFound();
  const p = all[i], next = all[(i + 1) % all.length];
  return <Page><article>
    <div className="wrap pj-top"><Link href="/projects" className="back" transitionTypes={['nav-back']}><i aria-hidden="true" />All projects</Link></div>
    <div className="wrap pj-lead"><ViewTransition name={`cover-${p.slug}`} share="morph" default="none"><div className="pj-pic"><Fit src={p.cover} alt={p.coverAlt} priority sizes="(max-width: 900px) 92vw, 60vw" /></div></ViewTransition>
    <header className="pj-head"><h1>{p.title}</h1><p className="lead">{p.summary}</p><dl><dt>Type</dt><dd>{p.category.join(', ')}</dd><dt>Scope</dt><dd>{p.scope}</dd>{p.location && <><dt>Location</dt><dd>{p.location}</dd></>}{p.year && <><dt>Year</dt><dd>{p.year}</dd></>}</dl></header></div>
    <div className="wrap pj-body"><Prose text={p.body} /></div>
    {p.compares.length + p.gallery.length > 0 && <section className="sec wrap tight gal" aria-label="Drawings and views">
      {p.compares.map((c) => <figure key={c.title} style={{ ['--r' as string]: RATIO[c.after] ?? 1.5 }}><CompareSlider c={c} /><figcaption><b>{c.title}</b> Drag to compare</figcaption></figure>)}
      {p.gallery.map((g) => <figure key={g.src} style={{ ['--r' as string]: RATIO[g.src] ?? 1.3 }}><Fit src={g.src} alt={g.alt} sizes="(max-width: 900px) 92vw, 45vw" />{g.caption && <figcaption>{g.caption}</figcaption>}</figure>)}
    </section>}
    {next.slug !== p.slug && <Link href={`/projects/${next.slug}`} className="wrap next" transitionTypes={['nav-forward']}><span>Next project</span><b>{next.title}</b></Link>}
  </article><CtaBand title="Want this for your home?" text="Send us your plot and we will tell you what is possible." /></Page>;
}
