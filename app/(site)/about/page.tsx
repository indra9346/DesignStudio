import type { Metadata } from 'next';
import Image from 'next/image';
import { CtaBand, Head, Page, PageHead } from '@/components/Bits';
import { getSettings } from '@/lib/db';
export const metadata: Metadata = { title: 'Our story', description: 'Veenashree and Likhita founded Square Feet Design Studio: a women-led architecture, interiors, construction and training studio.', alternates: { canonical: '/about' } };
export default async function About() {
  const s = await getSettings();
  return <Page><PageHead title="Two women who dared to build"><p>Square Feet Design Studio is more than a name on a wall. It carries the dreams of two women who built something of their own.</p></PageHead>
    <section className="wrap wide-pic" data-reveal="mask"><div data-parallax><Image src={s.foundersPhoto} alt="Two women reviewing drawings and material samples at a studio desk" fill sizes="100vw" priority /></div></section>
    <section className="sec wrap people">{[[s.founder1Name, s.founder1Role, s.founder1Bio], [s.founder2Name, s.founder2Role, s.founder2Bio]].map(([n, r, b]) => <article key={n} data-reveal><h2>{n}</h2><p className="role">{r}</p><p>{b}</p></article>)}</section>
    <section className="sec wrap quote" data-reveal><blockquote>Not just designed to be seen, but created to be experienced.</blockquote></section>
    <section className="sec wrap"><Head title="What we hold to" /><div className="why-list">{[['Function first', 'A room has to work before it can be beautiful. We plan movement, storage and light, then finish.'], ['Honest drawings', 'What you approve is what goes to site. The render, the sheet and the building should agree.'], ['Quality in execution', 'Creative design needs technical expertise and professional execution behind it.'], ['Knowledge is shared', 'We train students and graduates on practical work, so academic learning meets professional practice.']].map(([t, d]) => <div key={t} data-reveal><h3>{t}</h3><p>{d}</p></div>)}</div></section>
    <section className="sec wrap two-col"><div data-reveal><h2>Tools on our desk</h2><ul className="chips big">{['AutoCAD', 'SketchUp', 'Revit', '3ds Max', 'Enscape', 'Lumion', 'V-Ray', 'D5 Render', 'Photoshop', 'Tekla Structures', 'ETABS', 'Primavera P6'].map((t) => <li key={t}>{t}</li>)}</ul></div><div data-reveal><h2>Where we work</h2><p className="lead">{s.serviceAreas}</p><p>Building somewhere else? Ask us. Design and training can happen online.</p></div></section>
    <CtaBand title="Let’s draw yours" text="Bring a plot, a plan or just an idea." /></Page>;
}
