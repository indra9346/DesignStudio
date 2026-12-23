import Link from 'next/link';
import type { ReactNode } from 'react';
import { Analytics } from '@/components/Analytics';
import { Header } from '@/components/Header';
import { Mark, Wordmark } from '@/components/Logo';
import { Motion } from '@/components/Motion';
import { getSettings } from '@/lib/db';
import { chatLink, digits, igLink, ld, SITE } from '@/lib/site';

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const s = await getSettings(); const chat = chatLink(s);
  const biz = {
    '@context': 'https://schema.org', '@type': ['LocalBusiness', 'ProfessionalService'], '@id': `${SITE.url}/#studio`, name: SITE.name, slogan: SITE.tagline, url: SITE.url, logo: `${SITE.url}/icon.svg`, image: `${SITE.url}/opengraph-image`,
    description: 'Women-led architecture, interior design, construction and training studio.', areaServed: s.serviceAreas.split(/[,\n]/).map((x) => x.trim()).filter(Boolean), sameAs: [igLink(s)],
    founder: [s.founder1Name, s.founder2Name].filter(Boolean).map((name) => ({ '@type': 'Person', name })),
    ...(s.phone && { telephone: s.phone }), ...(s.email && { email: s.email }), ...(s.address && { address: s.address }),
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={ld(biz)} />
    <a href="#main" className="skip">Skip to content</a>
    <div className="loader" aria-hidden="true"><Mark draw /></div>
    <Header />
    <main id="main">{children}</main>
    <footer className="foot"><div className="wrap">
      <div className="foot-top"><Link href="/" className="brand big" aria-label="Home"><Mark /><Wordmark /></Link><p>Every Sq Ft, A Masterpiece</p></div>
      <div className="foot-cols">
        <nav aria-label="Services"><h2>Studio</h2><Link href="/services/architecture-elevations">Architecture and elevations</Link><Link href="/services/interior-design">Interior design</Link><Link href="/services/construction-turnkey">Construction and turnkey</Link><Link href="/projects">Projects</Link><Link href="/about">Our story</Link></nav>
        <nav aria-label="Learn"><h2>Learn</h2><Link href="/courses">Courses</Link><Link href="/courses#internship">Internships</Link><Link href="/journal">Journal</Link><Link href="/tools?tool=course">Course finder</Link></nav>
        <div><h2>Talk to us</h2><a href={chat.href} target="_blank" rel="noopener noreferrer" data-track="footer">{chat.label}</a>{s.phone && <a href={`tel:+${digits(s.phone).length === 10 ? '91' : ''}${digits(s.phone)}`}>{s.phone}</a>}{s.email && <a href={`mailto:${s.email}`}>{s.email}</a>}<a href={igLink(s)} target="_blank" rel="noopener noreferrer">Instagram</a><p>{s.serviceAreas}</p></div>
      </div>
      <p className="fine">© {new Date().getFullYear()} Square Feet Design Studio <Link href="/privacy">Privacy</Link></p>
    </div></footer>
    <a className="float" href={chat.href} target="_blank" rel="noopener noreferrer" aria-label={`Message the studio on ${chat.label}`} data-magnet data-track="float">
      {chat.whatsapp ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.4L3 21l4.7-1.2A9 9 0 1 0 12 3Zm0 1.7a7.3 7.3 0 1 1-3.8 13.5l-.3-.2-2.5.7.7-2.4-.2-.3A7.3 7.3 0 0 1 12 4.700Zm-3 3.600c-.2 0-.5.1-.7.300-.8.800-.9 2 0 3.400 1.300 2 2.900 3.300 5 4 1.500.500 2.700-.2 2.900-1.200.1-.4 0-.6-.2-.7l-1.600-.8c-.2-.1-.4-.1-.6.2l-.6.8c-.1.2-.3.2-.5.1-1.300-.5-2.200-1.400-2.900-2.500-.1-.2 0-.4.1-.5l.5-.7c.1-.2.1-.3 0-.5l-.700-1.600c-.2-.3-.4-.3-.7-.3Z" fill="currentColor" /></svg>
        : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4 3 11l7 3 3 7zM10 14l4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>}
    </a>
    <Analytics ga={s.ga4Id} pixel={s.metaPixelId} /><Motion />
  </>;
}
