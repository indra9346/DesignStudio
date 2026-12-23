'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import type { Course, Project, Settings } from '@/lib/types';
import { estimate, inrRange } from '@/lib/estimate';
import { Btn } from './Btn';
import { LiquidTabs } from './LiquidTabs';

type Rates = Pick<Settings, 'rateArchitecture' | 'rateInteriorEssential' | 'rateInteriorPremium' | 'rateInteriorLuxury' | 'rateConstructionStandard' | 'rateConstructionPremium'>;
const WORK: { id: string; t: string; levels: { t: string; k: keyof Rates; d: string }[] }[] = [
  { id: 'Interior design', t: 'Interiors', levels: [{ t: 'Essential', k: 'rateInteriorEssential', d: 'Simple, durable, well planned' }, { t: 'Premium', k: 'rateInteriorPremium', d: 'Panelling, lighting, better finishes' }, { t: 'Luxury', k: 'rateInteriorLuxury', d: 'Bespoke joinery, stone and brass' }] },
  { id: 'Architecture and elevation', t: 'Architecture', levels: [{ t: 'Design and drawings', k: 'rateArchitecture', d: 'Elevations, 2D detailing, 3D views' }] },
  { id: 'Construction or turnkey', t: 'Construction', levels: [{ t: 'Standard', k: 'rateConstructionStandard', d: 'Sound structure, sensible finishes' }, { t: 'Premium', k: 'rateConstructionPremium', d: 'Upgraded finishes and detailing' }] },
];
function Estimator({ rates }: { rates: Rates }) {
  const [w, setW] = useState(0), [l, setL] = useState(0), [a, setA] = useState(1200);
  const work = WORK[w], level = work.levels[Math.min(l, work.levels.length - 1)];
  const r = estimate(a, rates[level.k]); const side = Math.sqrt(a);
  const q = new URLSearchParams({ projectType: work.id, size: String(a), message: `Finish level: ${level.t}.${r ? ` Indicative cost shown: ${inrRange(r)}.` : ''}` });
  return (
    <div className="tool">
      <div className="tool-in">
        <fieldset><legend>What are you planning?</legend><div className="opts">{WORK.map((x, i) => <button type="button" key={x.id} aria-pressed={i === w} onClick={() => { setW(i); setL(0); }}>{x.t}</button>)}</div></fieldset>
        <fieldset><legend>Finish level</legend><div className="opts">{work.levels.map((x, i) => <button type="button" key={x.t} aria-pressed={x === level} onClick={() => setL(i)}>{x.t}<small>{x.d}</small></button>)}</div></fieldset>
        <div className="field"><label htmlFor="area">Area</label><div className="range"><input id="area" type="range" min={100} max={6000} step={50} value={a} style={{ ['--p' as string]: `${((a - 100) / 5900) * 100}%` }} onChange={(e) => setA(+e.target.value)} /><output>{a.toLocaleString('en-IN')} sq ft</output></div></div>
      </div>
      <div className="tool-out">
        <svg viewBox="0 0 300 230" role="img" aria-label={`A square of ${a} square feet is about ${side.toFixed(0)} feet on each side`}>
          {(() => { const s = 50 + (side / 78) * 130, x = 150 - s / 2, y = 205 - s; return <><rect x={x} y={y} width={s} height={s} className="plan" /><path d={`M${x + s * 0.55} ${y}V${y + s * 0.42}H${x + s}M${x} ${y + s * 0.62}H${x + s * 0.36}M${x + s * 0.55} ${y + s * 0.62}V${y + s}`} className="plan thin" /><path d={`M${x} ${y - 10}H${x + s}M${x} ${y - 15}v10M${x + s} ${y - 15}v10`} className="plan-dim" /><text x="150" y={y - 16} textAnchor="middle">{side.toFixed(0)} ft</text></>; })()}
        </svg>
        {r ? <><p className="tool-fig">{inrRange(r)}</p><p>Indicative only. The final cost depends on design, site and materials.</p></>
          : <><p className="tool-fig is-text">Rates confirmed on enquiry</p><p>Send this size and finish level, and the studio will reply with an indicative figure.</p></>}
        <Btn href={`/contact?${q}`}>{r ? 'Get an exact quote' : 'Get my estimate'}</Btn>
      </div>
    </div>
  );
}

const QUIZ = [
  { q: 'Which would you notice first?', o: [['Strong straight frames', 'frame'], ['A curve or folded shape', 'curve'], ['Stone, water and shade', 'court']] },
  { q: 'Pick a material to touch every day.', o: [['Dark metal and glass', 'frame'], ['Concrete and warm timber', 'curve'], ['Natural stone', 'court']] },
  { q: 'How should the house look at night?', o: [['Lines of light', 'frame'], ['Soft light washing the walls', 'curve'], ['Low lamps and reflections', 'court']] },
] as const;
const STYLES: Record<string, { t: string; d: string; p: string }> = {
  frame: { t: 'Framed modern', d: 'Stacked frames, dark tones and crisp lines of light.', p: 'the-palm-house' },
  curve: { t: 'Sculpted contemporary', d: 'Curves and folds in concrete and timber, softly lit.', p: 'the-corner-residence' },
  court: { t: 'Rooted and timeless', d: 'Stone, courtyards and shade, drawn from Indian tradition.', p: 'the-stepped-court' },
};
function Steps({ i, n }: { i: number; n: number }) { return <div className="steps" role="progressbar" aria-valuemin={0} aria-valuemax={n} aria-valuenow={i} aria-label="Progress">{Array.from({ length: n }, (_, k) => <i key={k} className={k < i ? 'on' : ''} />)}</div>; }

function StyleQuiz({ projects }: { projects: Project[] }) {
  const [ans, setAns] = useState<string[]>([]);
  if (ans.length < QUIZ.length) { const s = QUIZ[ans.length]; return <div className="quiz"><Steps i={ans.length} n={QUIZ.length} /><div key={ans.length} className="quiz-q"><h3>{s.q}</h3><div className="opts big">{s.o.map(([t, k]) => <button type="button" key={k} onClick={() => setAns([...ans, k])}>{t}</button>)}</div></div>{ans.length > 0 && <button type="button" className="tlink" onClick={() => setAns(ans.slice(0, -1))}>Back one question</button>}</div>; }
  const count = ans.reduce<Record<string, number>>((m, k) => ({ ...m, [k]: (m[k] ?? 0) + 1 }), {});
  const win = ans.reduce((b, k) => (count[k] > count[b] ? k : b), ans[0]); const st = STYLES[win]; const p = projects.find((x) => x.slug === st.p);
  return (
    <div className="quiz-res">{p && <div className="quiz-pic"><Image src={p.cover} alt={p.coverAlt} fill sizes="(max-width: 900px) 92vw, 50vw" /></div>}
      <div><p>Your elevation style</p><h3>{st.t}</h3><p>{st.d}</p>{p && <Link className="tlink" href={`/projects/${p.slug}`}>See it in {p.title}</Link>}
        <div className="btns"><Btn href={`/contact?${new URLSearchParams({ projectType: 'Architecture and elevation', message: `My elevation style from the quiz: ${st.t}.` })}`}>Design mine</Btn><Btn kind="line" onClick={() => setAns([])}>Start again</Btn></div></div></div>
  );
}
const FIND = [
  { q: 'What is your background?', o: [['Architecture', 'architecture'], ['Interiors', 'interiors'], ['Civil engineering', 'civil'], ['New to design', 'new']] },
  { q: 'What do you want to be able to do?', o: [['Draw plans and elevations', 'draw'], ['Make realistic 3D images', 'visualise'], ['Model a whole building', 'model'], ['Analyse structures', 'engineer'], ['Run a project schedule', 'manage'], ['Learn design basics', 'design']] },
] as const;
function CourseFinder({ courses }: { courses: Course[] }) {
  const [ans, setAns] = useState<string[]>([]);
  if (ans.length < 2) { const s = FIND[ans.length]; return <div className="quiz"><Steps i={ans.length} n={2} /><div key={ans.length} className="quiz-q"><h3>{s.q}</h3><div className="opts big">{s.o.map(([t, k]) => <button type="button" key={k} onClick={() => setAns([...ans, k])}>{t}</button>)}</div></div>{ans.length > 0 && <button type="button" className="tlink" onClick={() => setAns([])}>Back one question</button>}</div>; }
  const c = [...courses].map((x) => ({ x, s: (x.interests.includes(ans[1]) ? 3 : 0) + (x.interests.includes(ans[0]) ? 1 : 0) })).sort((a, b) => b.s - a.s)[0]?.x;
  if (!c) return <p>Courses are being updated. <Link className="tlink" href="/contact?for=course">Ask the studio</Link></p>;
  return <div className="quiz-res one"><div><p>Start with</p><h3>{c.title}</h3><p>{c.summary} {c.outcome}</p><ul className="chips">{c.topics.map((t) => <li key={t}>{t}</li>)}</ul><div className="btns"><Btn href={`/contact?for=course&course=${encodeURIComponent(c.title)}`}>Enquire for fees and next batch</Btn><Btn kind="line" onClick={() => setAns([])}>Start again</Btn></div></div></div>;
}
const TABS = [{ id: 'cost', label: 'Cost planner' }, { id: 'style', label: 'Elevation style' }, { id: 'course', label: 'Course finder' }];
export function Tools({ rates, projects, courses }: { rates: Rates; projects: Project[]; courses: Course[] }) {
  const q = useSearchParams().get('tool'); const [t, setT] = useState(TABS.some((x) => x.id === q) ? q! : 'cost');
  return <><LiquidTabs label="Planning tools" panel="tool-panel" items={TABS} value={t} onChange={setT} /><div id="tool-panel" role="tabpanel" key={t} className="tool-panel">{t === 'cost' ? <Estimator rates={rates} /> : t === 'style' ? <StyleQuiz projects={projects} /> : <CourseFinder courses={courses} />}</div></>;
}
