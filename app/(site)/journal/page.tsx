import type { Metadata } from 'next';
import Link from 'next/link';
import { Page, PageHead } from '@/components/Bits';
import { GuideForm } from '@/components/Forms';
import { PostCard } from '@/components/PostCard';
import { getPosts } from '@/lib/db';
export const metadata: Metadata = { title: 'Journal: home design tips', description: 'Interior mistakes, kitchen dimensions, colour rules and elevation ideas from a working design studio.', alternates: { canonical: '/journal' } };
export default async function Journal({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const [all, { topic }] = await Promise.all([getPosts(), searchParams]); const cats = [...new Set(all.map((p) => p.category))]; const list = topic ? all.filter((p) => p.category === topic) : all;
  return <Page><PageHead title="Good design, explained"><p>What we tell our clients and students, written down.</p></PageHead>
    <section className="wrap sec first"><nav className="chips links" aria-label="Topics"><Link href="/journal" scroll={false} aria-current={!topic ? 'page' : undefined}>All</Link>{cats.map((c) => <Link key={c} scroll={false} href={`/journal?topic=${encodeURIComponent(c)}`} aria-current={topic === c ? 'page' : undefined}>{c}</Link>)}</nav><div className="grid-projects">{list.map((p) => <div className="cell" key={p.slug}><PostCard p={p} /></div>)}{!list.length && <div className="empty"><p>Nothing on this topic yet.</p><Link className="tlink" href="/journal">See every article</Link></div>}</div></section>
    <section className="sec wrap two-col guide"><div><h2>Free kitchen dimension guide</h2><p className="lead">Eleven standard sizes on one printable page. Take it to your carpenter.</p></div><GuideForm /></section></Page>;
}
