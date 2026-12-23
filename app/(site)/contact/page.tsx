import type { Metadata } from 'next';
import { Page, PageHead } from '@/components/Bits';
import { EnquiryForm } from '@/components/Forms';
import { getCourses, getSettings } from '@/lib/db';
import { chatLink, digits } from '@/lib/site';
export const metadata: Metadata = { title: 'Book a consultation', description: 'Talk to Square Feet Design Studio about your home elevation, interiors, construction or a design course.', alternates: { canonical: '/contact' } };
export default async function Contact({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [s, c, q] = await Promise.all([getSettings(), getCourses(), searchParams]); const chat = chatLink(s); const d: Record<string, string> = {};
  for (const k of ['projectType', 'size', 'message', 'course']) if (typeof q[k] === 'string') d[k] = (q[k] as string).slice(0, 300); if (q.for === 'course') d.kind = 'course';
  const map = /^https:\/\/(www\.google\.com\/maps|maps\.app\.goo\.gl|goo\.gl\/maps)/.test(s.mapUrl) ? s.mapUrl : '';
  return <Page><PageHead title="Tell us about your square feet"><p>A plot, a flat, a single room or a new skill. Start here.</p></PageHead>
    <section className="wrap sec first"><EnquiryForm defaults={d} courses={c.map((x) => x.title)} /></section>
    <section className="wrap sec ways"><a href={chat.href} target="_blank" rel="noopener noreferrer" data-track="contact"><h2>{chat.label}</h2><p>The quickest way to reach us</p></a>
      {s.phone ? <a href={`tel:+${digits(s.phone).length === 10 ? '91' : ''}${digits(s.phone)}`}><h2>Call</h2><p>{s.phone}</p></a> : <div><h2>Call</h2><p>Phone number to be confirmed</p></div>}
      {s.email ? <a href={`mailto:${s.email}`}><h2>Email</h2><p>{s.email}</p></a> : <div><h2>Email</h2><p>Email address to be confirmed</p></div>}
      <div><h2>Studio</h2><p>{s.address || 'Studio address to be confirmed'}</p>{s.hours && <p>{s.hours}</p>}<p>Working in {s.serviceAreas}</p>{map && <a className="tlink" href={map} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>}</div></section></Page>;
}
