import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { CtaBand, Head, Kinetic, Page } from '@/components/Bits';
import { Btn } from '@/components/Btn';
import { CompareSlider } from '@/components/CompareSlider';
import { EnquiryForm } from '@/components/Forms';
import { PlumbHero } from '@/components/PlumbHero';
import { Process } from '@/components/Process';
import { ProjectGrid } from '@/components/ProjectGrid';
import { getCourses, getProjects, getSettings, getTestimonials } from '@/lib/db';
import { services } from '@/lib/services';
import { igLink } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };
export default async function Home() {
  const [projects, courses, s, words] = await Promise.all([getProjects(), getCourses(), getSettings(), getTestimonials()]);
  const bed = projects.find((p) => p.compares.length && p.category.includes('Interiors')) ?? projects.find((p) => p.compares.length);
  const tools = new Set(courses.flatMap((c) => c.topics).filter((t) => /autocad|sketchup|3ds|enscape|lumion|v-ray|d5|photoshop|revit|tekla|etabs|primavera/i.test(t))).size;
  return <Page>
    <PlumbHero /><Kinetic />
    <section className="sec wrap story">
      <div className="story-pic" data-reveal="mask"><div data-parallax><Image src={s.foundersPhoto} alt="Two women reviewing drawings and material samples at a studio desk" fill sizes="(max-width: 900px) 92vw, 50vw" /></div></div>
      <div className="story-txt"><Head n="01" title="Two women, one dream, one strong vision" /><p className="lead">{s.founder1Name} and {s.founder2Name} dared to build something of their own: a studio where the people who draw your home also care for it on site, and teach others how it is done.</p><Link className="tlink" href="/about">Read our story</Link></div>
    </section>
    <section className="sec wrap"><Head n="02" title="Four ways we work with you" />
      <div className="svc">{services.map((x) => <Link key={x.slug} href={`/services/${x.slug}`} className="svc-card" data-reveal="mask"><Image src={x.image} alt={x.imageAlt} fill sizes="(max-width: 760px) 92vw, 50vw" /><span className="svc-cap"><b>{x.title}</b><span>{x.short}</span><em>Explore</em></span></Link>)}
        <Link href="/courses" className="svc-card" data-reveal="mask"><Image src="/img/b-desk.webp" alt="Drafting table with a house model, scale rulers and rolled drawings" fill sizes="(max-width: 760px) 92vw, 50vw" /><span className="svc-cap"><b>Training and courses</b><span>Learn the software and the thinking behind it.</span><em>Explore</em></span></Link></div>
    </section>
    <section className="sec wrap"><Head n="03" title="Homes with an identity"><Link className="tlink" href="/projects">See all projects</Link></Head><Suspense fallback={<div className="skel" />}><ProjectGrid projects={projects} /></Suspense></section>
    {bed && <section className="sec wrap"><Head n="04" title="What we draw is what you get"><p>Drag across the room. On one side is our SketchUp model, on the other the final render.</p></Head><div data-reveal="mask"><CompareSlider c={bed.compares[0]} ratio="16/11" /></div></section>}
    <section className="sec wrap"><Head n="05" title="From first line to front door" /><Process /></section>
    <section className="sec wrap why"><Head n="06" title="Why homeowners choose us" />
      <dl className="counts"><div><dt>founders lead the studio</dt><dd data-count="2">2</dd></div><div><dt>services under one roof</dt><dd data-count="4">4</dd></div><div><dt>design tools we teach</dt><dd data-count={tools}>{tools}</dd></div></dl>
      <div className="why-list">{[['Women-led', 'A civil engineer and an architectural designer, working on the same drawing.'], ['Design and build together', 'No gap between the person who imagined it and the person who builds it.'], ['Detail-obsessed', 'Levels, grooves, projections and finishes are written on the sheet, to the inch.'], ['We explain everything', 'We teach design, so you will always know why a decision was made.']].map(([t, d]) => <div key={t} data-reveal><h3>{t}</h3><p>{d}</p></div>)}</div>
    </section>
    <section className="edu"><div className="beams" aria-hidden="true"><i /><i /><i /><i /></div><div className="wrap edu-in"><div data-reveal><h2>Gain knowledge, develop skills and build your future</h2><p className="lead">Online courses and internships for students, fresh graduates and career changers. Taught by the people who use these tools on real projects.</p><div className="btns"><Btn href="/courses">Explore courses</Btn><Btn href="/courses#internship" kind="line">Apply for an internship</Btn></div></div>
      <ul className="edu-list">{courses.slice(0, 6).map((c) => <li key={c.slug}><Link href={`/courses?open=${c.slug}#${c.slug}`}>{c.title}<span>{c.topics.slice(0, 3).join(', ')}</span></Link></li>)}</ul></div></section>
    <section className="sec wrap"><Head n="07" title="In our clients’ words" />
      {words.length ? <div className="words">{words.map((w) => <blockquote key={w.slug} data-reveal><p>{w.quote}</p><footer><b>{w.name}</b> {w.context}</footer></blockquote>)}</div>
        : <div className="words is-empty">{['A homeowner', 'An interiors client', 'A student'].map((t) => <div key={t}><p>Reserved for {t.toLowerCase()}’s own words</p></div>)}</div>}
      {!words.length && <p className="note">We are a young studio and only publish real reviews. Worked with us? <Link className="tlink" href="/contact">Send us yours</Link></p>}
    </section>
    <section className="sec wrap"><Head n="08" title="From our Instagram"><a className="tlink" href={igLink(s)} target="_blank" rel="noopener noreferrer">Follow @{s.instagram}</a></Head>
      <div className="insta">{projects.slice(0, 6).map((p) => <a key={p.slug} href={igLink(s)} target="_blank" rel="noopener noreferrer" aria-label={`${p.title}, open our Instagram`}><Image src={p.cover} alt="" fill sizes="(max-width: 760px) 46vw, 20vw" /></a>)}</div></section>
    <CtaBand href="/tools" title="Curious what it could cost?" text="Set your area and finish level in the planner, or find your elevation style." label="Open the planner" />
    <section className="sec wrap" id="enquire"><EnquiryForm courses={courses.map((c) => c.title)} /></section>
  </Page>;
}
