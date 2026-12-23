import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import { CtaBand, Page, Prose } from '@/components/Bits';
import { GuideForm } from '@/components/Forms';
import { Fit } from '@/components/Fit';
import { Kitchen, Palette } from '@/components/Kitchen';
import { day, PostCard } from '@/components/PostCard';
import { Share } from '@/components/Share';
import { getPosts } from '@/lib/db';
import { ld, SITE } from '@/lib/site';
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => (await getPosts()).map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params; const p = (await getPosts()).find((x) => x.slug === slug); return p ? { title: p.title, description: p.excerpt, alternates: { canonical: `/journal/${slug}` }, openGraph: { type: 'article', publishedTime: p.date, images: [p.cover] } } : {}; }
export default async function PostPage({ params }: P) {
  const { slug } = await params; const all = await getPosts(); const p = all.find((x) => x.slug === slug); if (!p) notFound(); const url = `${SITE.url}/journal/${slug}`;
  return <Page><script type="application/ld+json" dangerouslySetInnerHTML={ld({ '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.excerpt, datePublished: p.date, image: p.cover.startsWith('http') ? p.cover : SITE.url + p.cover, author: { '@type': 'Organization', name: SITE.name }, publisher: { '@id': `${SITE.url}/#studio` }, mainEntityOfPage: url })} />
    <article><div className="wrap pj-top"><Link href="/journal" className="back" transitionTypes={['nav-back']}><i aria-hidden="true" />Journal</Link></div>
      <div className="wrap pj-lead"><ViewTransition name={`post-${p.slug}`} share="morph" default="none"><div className="pj-pic"><Fit src={p.cover} alt={p.coverAlt} priority sizes="(max-width: 900px) 92vw, 55vw" /></div></ViewTransition>
      <header className="pj-head"><p>{p.category}, {day(p.date)}</p><h1>{p.title}</h1><p className="lead">{p.excerpt}</p></header></div>
      <div className="wrap read">{p.feature === 'kitchen' && <Kitchen />}{p.feature === 'palette' && <Palette />}<Prose text={p.body} /><Share url={url} title={p.title} /></div>
      {p.feature === 'kitchen' && <section className="sec wrap two-col guide"><div><h2>Take the sizes with you</h2><p className="lead">The same dimensions on one printable page.</p></div><GuideForm /></section>}
    </article>
    <section className="sec wrap"><h2>Keep reading</h2><div className="grid-posts">{all.filter((x) => x.slug !== slug).slice(0, 3).map((x) => <PostCard key={x.slug} p={x} />)}</div></section><CtaBand /></Page>;
}
