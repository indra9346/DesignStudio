import type { Metadata } from 'next';
import { Fit } from '@/components/Fit';
import { CtaBand, Page, PageHead } from '@/components/Bits';
import { Btn } from '@/components/Btn';
import { services } from '@/lib/services';
export const metadata: Metadata = { title: 'Architecture, interiors and construction services', description: 'Home elevation design, interior design and turnkey construction in Bengaluru, from one women-led studio.', alternates: { canonical: '/services' } };
export default function Services() {
  return <Page><PageHead title="Design and build, under one roof"><p>Come to us for one drawing or the whole home.</p></PageHead>
    <div className="wrap rows">{services.map((s) => <article key={s.slug} className="row" id={s.slug}><Fit className="row-pic" src={s.image} alt={s.imageAlt} sizes="(max-width: 900px) 92vw, 45vw" /><div><h2>{s.title}</h2><p className="lead">{s.lead}</p><ul className="ticks cols">{s.included.map((i) => <li key={i.t}><b>{i.t}</b>{i.d}</li>)}</ul><Btn href={`/services/${s.slug}`} kind="line">Explore {s.title.toLowerCase()}</Btn></div></article>)}</div>
    <CtaBand title="Rather learn to do it yourself?" text="We also teach the tools and thinking behind this work." href="/courses" label="Explore courses" /></Page>;
}
