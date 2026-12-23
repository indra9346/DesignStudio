import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Page, PageHead } from '@/components/Bits';
import { Tools } from '@/components/Tools';
import { getCourses, getProjects, getSettings } from '@/lib/db';
export const metadata: Metadata = { title: 'Home cost planner and elevation style quiz', description: 'Plan your home by square feet, find your elevation style, or choose a design course.', alternates: { canonical: '/tools' } };
export default async function ToolsPage() {
  const [s, p, c] = await Promise.all([getSettings(), getProjects(), getCourses()]);
  const rates = { rateArchitecture: s.rateArchitecture, rateInteriorEssential: s.rateInteriorEssential, rateInteriorPremium: s.rateInteriorPremium, rateInteriorLuxury: s.rateInteriorLuxury, rateConstructionStandard: s.rateConstructionStandard, rateConstructionPremium: s.rateConstructionPremium };
  return <Page><PageHead title="Plan it, square foot by square foot"><p>Three quick tools. No sign-up.</p></PageHead><section className="wrap sec first"><Suspense fallback={<div className="skel" />}><Tools rates={rates} projects={p} courses={c} /></Suspense></section></Page>;
}
