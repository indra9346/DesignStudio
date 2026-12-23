import type { Metadata } from 'next';
import { Faq, Head, Page, PageHead, CtaBand } from '@/components/Bits';
import { CourseList } from '@/components/CourseList';
import { InternshipForm } from '@/components/Forms';
import { getCourses } from '@/lib/db';
import { ld, SITE } from '@/lib/site';
export const metadata: Metadata = { title: 'AutoCAD, SketchUp and interior design courses online', description: 'Online courses in AutoCAD, SketchUp, Revit, rendering and design, plus internships for architecture, interior and civil students.', alternates: { canonical: '/courses' } };
const faqs = [
  { q: 'What are the fees?', a: 'Fees depend on the course and batch. Send an enquiry and we will share the current fee and start date.' },
  { q: 'When does the next batch begin?', a: 'We confirm dates once we know which course you want. Enquire and we will tell you the next start.' },
  { q: 'Do I get a certificate?', a: 'Ask us about certification for the course you are interested in, and we will confirm what is included.' },
  { q: 'Do I need experience?', a: 'No. Courses run from beginner to advanced, and we will help you pick the right starting point.' },
];
export default async function Courses({ searchParams }: { searchParams: Promise<{ open?: string }> }) {
  const [c, q] = await Promise.all([getCourses(), searchParams]);
  return <Page>
    <script type="application/ld+json" dangerouslySetInnerHTML={ld([...c.map((x) => ({ '@context': 'https://schema.org', '@type': 'Course', name: x.title, description: `${x.summary} ${x.outcome}`, provider: { '@type': 'Organization', name: SITE.name, sameAs: SITE.url }, url: `${SITE.url}/courses#${x.slug}` })), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }])} />
    <PageHead title="Learn beyond the classroom" img="/img/b-desk.webp" alt="Drafting table with a house model and drawings in daylight"><p>Practical, hands-on training from working designers. Online, from beginner to advanced.</p></PageHead>
    <section className="sec wrap"><Head title="Courses"><a className="tlink" href="/tools?tool=course">Not sure? Find your course</a></Head><CourseList key={q.open ?? ''} courses={c} openSlug={q.open} /></section>
    <section className="sec wrap two-col intern" id="internship"><div><Head title="Internships" /><p className="lead">For aspiring students and fresh graduates in architecture, interior design and civil engineering.</p><ul className="ticks"><li>Practical industry exposure</li><li>Technical skill development</li><li>Design understanding</li><li>Real project experience</li></ul></div><InternshipForm /></section>
    <section className="sec wrap narrow"><Head title="Before you enrol" /><Faq items={faqs} group="course" /></section>
    <CtaBand title="Build your future, one drawing at a time" text="Tell us where you are starting from." href="/contact?for=course" label="Ask about courses" /></Page>;
}
