import type { Metadata } from 'next';
import { Page, Prose } from '@/components/Bits';
import { Kitchen } from '@/components/Kitchen';
import { Mark, Wordmark } from '@/components/Logo';
import { PrintBtn } from '@/components/Share';
import { seedPosts } from '@/lib/seed';
export const metadata: Metadata = { title: 'Kitchen dimension guide', robots: { index: false } };
export default function Guide() { const table = seedPosts.find((p) => p.feature === 'kitchen')!.body.match(/\|[\s\S]*\|/)![0]; return <Page><section className="wrap read guide-page"><div className="brand"><Mark /><Wordmark /></div><h1>Kitchen dimension guide</h1><p className="lead">Standard sizes to plan with. Adjust the countertop first, to suit the person who cooks most.</p><Kitchen /><Prose text={table} /><PrintBtn /></section></Page>; }
