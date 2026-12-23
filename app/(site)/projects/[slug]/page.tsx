import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import { CtaBand, Page, Prose } from '@/components/Bits';
import { CompareSlider } from '@/components/CompareSlider';
import { getProjects } from '@/lib/db';
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => (await getProjects()).map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params; const p = (await getProjects()).find((x) => x.slug === slug); return p ? { title: p.title, description: p.summary, alternates: { canonical: `/projects/${slug}` }, openGraph: { images: [p.cover] } } : {}; }
export default async function ProjectPage({ params }: P) {
  const { slug } = await params; const all = await getProjects(); const i = all.findIndex((x) => x.slug === slug); if (i < 0) notFound();
  const p = all[i], next = all[(i + 1) % all.length];
  return <Page><article>
    <div className="wrap pj-top"><Link href="/projects" className="back" transitionTypes={['nav-back']}><i aria-hidden="true" />All projects</Link></div>
    <div className="wrap"><ViewTransition name={`cover-${p.slug}`} share="morph" default="none"><div className="pj-pic"><Image src={p.cover} alt={p.coverAlt} fill priority sizes="(max-width: 1300px) 94vw, 1240px" /></div></ViewTransition></div>
    <header className="wrap pj-head"><h1>{p.title}</h1><p className="lead">{p.summary}</p></header>
    <div className="wrap pj-body"><dl><dt>Type</dt><dd>{p.category.join(', ')}</dd><dt>Scope</dt><dd>{p.scope}</dd>{p.location && <><dt>Location</dt><dd>{p.location}</dd></>}{p.year && <><dt>Year</dt><dd>{p.year}</dd></>}</dl><Prose text={p.body} /></div>
    {p.compares.map((c) => <section className="sec wrap tight" key={c.title}><h2>{c.title}</h2><CompareSlider c={c} ratio={/bed/.test(c.after) ? '1/1' : '14/9'} /></section>)}
    {p.gallery.length > 0 && <section className="sec wrap tight gal">{p.gallery.map((g) => <figure key={g.src} data-reveal><Image src={g.src} alt={g.alt} width={1400} height={1000} sizes="(max-width: 900px) 92vw, 60vw" />{g.caption && <figcaption>{g.caption}</figcaption>}</figure>)}</section>}
    {next.slug !== p.slug && <Link href={`/projects/${next.slug}`} className="wrap next" transitionTypes={['nav-forward']}><span>Next project</span><b>{next.title}</b></Link>}
  </article><CtaBand title="Want this for your home?" text="Send us your plot and we will tell you what is possible." /></Page>;
}
