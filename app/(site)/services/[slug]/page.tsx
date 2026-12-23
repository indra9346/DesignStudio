import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CtaBand, Faq, Head, Page, PageHead } from '@/components/Bits';
import { CompareSlider } from '@/components/CompareSlider';
import { ProjectCard } from '@/components/ProjectGrid';
import { getProjects } from '@/lib/db';
import { services } from '@/lib/services';
import { ld, SITE } from '@/lib/site';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params; const s = services.find((x) => x.slug === slug); return s ? { title: s.seo, description: `${s.short} ${s.lead}`, alternates: { canonical: `/services/${slug}` } } : {}; }
export default async function ServicePage({ params }: P) {
  const { slug } = await params; const s = services.find((x) => x.slug === slug); if (!s) notFound();
  const all = await getProjects(); const list = all.filter((p) => s.projects.includes(p.slug)); const cmp = list.flatMap((p) => p.compares)[0];
  const type = { architecture: 'Architecture and elevation', interiors: 'Interior design', construction: 'Construction or turnkey' }[s.kind]!;
  return <Page>
    <script type="application/ld+json" dangerouslySetInnerHTML={ld([{ '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.short, provider: { '@id': `${SITE.url}/#studio` }, areaServed: 'Bengaluru' }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }])} />
    <PageHead title={s.title} img={s.image} alt={s.imageAlt}><p>{s.lead}</p></PageHead>
    {s.concept && <p className="wrap note">The picture above is a concept visual, not a completed project.</p>}
    <section className="sec wrap"><Head title="What is included" /><div className="why-list">{s.included.map((i) => <div key={i.t} data-reveal><h3>{i.t}</h3><p>{i.d}</p></div>)}</div></section>
    {cmp && <section className="sec wrap show"><Head title="See the difference a drawing makes"><p>Drag the handle. One side is our drawing or model, the other is the finished design.</p></Head><CompareSlider c={cmp} /></section>}
    <section className="sec wrap"><Head title="How it goes" /><ol className="flow">{s.steps.map((t, i) => <li key={t} data-reveal><span className="num">{String(i + 1).padStart(2, '0')}</span>{t}</li>)}</ol></section>
    {list.length > 0 && <section className="sec wrap"><Head title="From our drawing board" /><div className="grid-projects">{list.map((p) => <ProjectCard key={p.slug} p={p} />)}</div></section>}
    {slug === 'interior-design' && <section className="sec wrap two-col"><div className="mini-pic" data-reveal="mask"><Image src="/img/b-kitchen.webp" alt="Concept kitchen in white, cobalt and orange" fill sizes="(max-width: 900px) 92vw, 46vw" /></div><div data-reveal><h2>Kitchens, planned to the inch</h2><p className="lead">Counter height, chimney clearance and the gap between sink and hob decide whether a kitchen is a pleasure to use.</p><p>Concept visual shown.</p><a className="tlink" href="/journal/standard-kitchen-dimensions">See the standard dimensions</a></div></section>}
    <section className="sec wrap narrow"><Head title="Good questions" /><Faq items={s.faqs} group="svc" /></section>
    <CtaBand href={`/contact?projectType=${encodeURIComponent(type)}`} /></Page>;
}
