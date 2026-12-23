import type { Metadata } from 'next';
import { Page, PageHead, Prose } from '@/components/Bits';
export const metadata: Metadata = { title: 'Privacy', alternates: { canonical: '/privacy' } };
const t = `## What we collect
When you send a form, we store what you typed: your name, phone, email and the details of your project, course or application. Internship applicants can also upload a resume.

## Why we collect it
Only to reply to you and to prepare your quote, course place or internship review. We do not sell your details.

## Where it is kept
Enquiries and resumes are stored in a private database that only the studio can open.

## Cookies
Analytics cookies load only if you choose Allow. You can clear that choice by clearing this site’s data in your browser.

## Your choice
Ask us at any time to show, correct or delete your details. Use any option on the [contact page](/contact).`;
export default function Privacy() { return <Page><PageHead title="Your details stay with us" /><section className="wrap read sec first"><Prose text={t} /></section></Page>; }
