'use client';
import { useState } from 'react';
import type { Course } from '@/lib/types';
import { Btn } from './Btn';

/** Each row opens in place, so the course you tapped becomes the details. */
export function CourseList({ courses, openSlug }: { courses: Course[]; openSlug?: string }) {
  const [open, setOpen] = useState(openSlug ?? courses[0]?.slug ?? '');
  return (
    <ul className="courses">{courses.map((c) => { const on = open === c.slug; return (
      <li key={c.slug} id={c.slug} className={on ? 'on' : ''}>
        <h3><button type="button" aria-expanded={on} aria-controls={`c-${c.slug}`} onClick={() => setOpen(on ? '' : c.slug)}><span>{c.title}</span><em>{c.level}</em><i className="plus" aria-hidden="true" /></button></h3>
        <div className="fold" id={`c-${c.slug}`} inert={!on}><div><div className="fold-in">
          <div><p className="lead">{c.summary}</p><p>{c.outcome}</p><ul className="chips">{c.topics.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <dl><dt>Mode</dt><dd>{c.mode}</dd><dt>Duration and batch</dt><dd>{c.duration}</dd><dt>Who it is for</dt><dd>{c.audience}</dd><dt>Fees</dt><dd>Enquire for fees and next batch</dd></dl>
          <Btn href={`/contact?for=course&course=${encodeURIComponent(c.title)}`}>Enquire about this course</Btn>
        </div></div></div>
      </li>); })}</ul>
  );
}
