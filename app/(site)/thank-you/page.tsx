import type { Metadata } from 'next';
import { Page } from '@/components/Bits';
import { Btn } from '@/components/Btn';
import { Mark } from '@/components/Logo';
import { getSettings } from '@/lib/db';
import { chatLink } from '@/lib/site';
export const metadata: Metadata = { title: 'Thank you', robots: { index: false } };
export default async function Thanks({ searchParams }: { searchParams: Promise<{ for?: string }> }) {
  const [s, q] = await Promise.all([getSettings(), searchParams]); const chat = chatLink(s, 'Hello, I just sent an enquiry on your website.'); const course = q.for === 'course';
  return <Page><section className="thanks wrap"><Mark draw /><h1>Your first line is drawn</h1><p className="lead">We have your message and will reply personally. {course ? 'Expect the fees and next batch dates for your course.' : 'If you have a floor plan or reference pictures, keep them ready.'}</p><div className="btns"><Btn href={chat.href} ext track="thank-you">Continue on {chat.label}</Btn><Btn href={course ? '/journal' : '/projects'} kind="line">{course ? 'Read the journal' : 'Look at projects'}</Btn></div></section></Page>;
}
