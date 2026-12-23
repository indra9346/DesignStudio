'use client';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useRef, useState, type ReactNode } from 'react';
import { submitLead, type LeadState } from '@/app/actions';
import { track } from './Motion';

const idle: LeadState = { status: 'idle' };

export function Field({ name, label, error, children, hint }: { name: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return <div className={`field ${error ? 'has-error' : ''}`}><label htmlFor={name}>{label}</label>{children}{hint && !error && <small id={`${name}-d`}>{hint}</small>}{error && <small className="err" id={`${name}-d`}>{error}</small>}</div>;
}
const a11y = (n: string, e?: string) => ({ id: n, name: n, 'aria-invalid': !!e || undefined, 'aria-describedby': e ? `${n}-d` : undefined });

function useLead(kind: string, onDone?: () => void) {
  const [state, action, pending] = useActionState(submitLead, idle);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef(onDone); done.current = onDone;
  useEffect(() => {
    if (state.status === 'done') { track('lead', kind); done.current?.(); }
    if (state.status === 'error') { const f = form.current?.querySelector<HTMLElement>('[aria-invalid=true]') ?? form.current?.querySelector<HTMLElement>('.form-err'); f?.focus(); }
  }, [state, kind]);
  return { state, action, pending, form, e: state.errors ?? {} };
}
/** Chasing squares while sending, then a stamp when saved. */
export function Send({ pending, done, children, sent = 'Received' }: { pending: boolean; done: boolean; children: ReactNode; sent?: string }) {
  return (
    <button className={`btn btn-gold send ${pending ? 'is-busy' : ''} ${done ? 'is-done' : ''}`} type="submit" disabled={pending || done} data-magnet>
      <span className="btn-in">{children}</span><span className="chase" aria-hidden="true"><i /><i /><i /></span><span className="stamp" aria-hidden={!done}>{sent}</span>
      <span className="sr" role="status">{pending ? 'Sending' : done ? sent : ''}</span>
    </button>
  );
}
const Trap = () => <input type="text" name="company" tabIndex={-1} autoComplete="off" className="trap" aria-hidden="true" />;
const FormErr = ({ m }: { m?: string }) => (m ? <p className="form-err" role="alert" tabIndex={-1}>{m}</p> : null);

export function EnquiryForm({ defaults = {}, compact, courses = [] }: { defaults?: Record<string, string>; compact?: boolean; courses?: string[] }) {
  const router = useRouter();
  const [mode, setMode] = useState<'project' | 'course'>(defaults.kind === 'course' ? 'course' : 'project');
  const { state, action, pending, form, e } = useLead(mode, () => { setTimeout(() => router.push(`/thank-you?for=${mode}`), 900); });
  const [v, setV] = useState<Record<string, string>>(defaults);
  const bind = (n: string) => ({ ...a11y(n, e[n]), value: v[n] ?? '', onChange: (x: { target: { value: string } }) => setV({ ...v, [n]: x.target.value }) });
  return (
    <div className={`sweep ${mode === 'course' ? 'is-flip' : ''} ${compact ? 'is-compact' : ''}`}>
      <div className="sweep-panel">
        <div key={mode} className="sweep-copy">
          <h2>{mode === 'project' ? 'Planning your dream home?' : 'Ready to learn design?'}</h2>
          <p>{mode === 'project' ? 'Let’s design every square foot. Tell us a little and one of us will call you back.' : 'Tell us where you are starting from. We will share fees, timings and the next batch.'}</p>
          <button type="button" className="btn btn-dark" onClick={() => setMode(mode === 'project' ? 'course' : 'project')}><span className="btn-in">{mode === 'project' ? 'I want to learn instead' : 'I have a project instead'}</span></button>
        </div>
      </div>
      <form ref={form} action={action} className="form sweep-form" noValidate>
        <input type="hidden" name="kind" value={mode} /><Trap /><FormErr m={e.form} />
        <Field name="name" label="Your name" error={e.name}><input {...bind('name')} autoComplete="name" /></Field>
        <div className="two">
          <Field name="phone" label="Phone or WhatsApp" error={e.phone}><input {...bind('phone')} type="tel" autoComplete="tel" inputMode="tel" /></Field>
          <Field name="email" label="Email (optional)" error={e.email}><input {...bind('email')} type="email" autoComplete="email" /></Field>
        </div>
        {mode === 'project' ? <>
          <div className="two">
            <Field name="projectType" label="What do you need?"><select {...bind('projectType')}><option value="">Choose one</option>{['Architecture and elevation', 'Interior design', 'Construction or turnkey', 'Not sure yet'].map((o) => <option key={o}>{o}</option>)}</select></Field>
            <Field name="location" label="Project location"><input {...bind('location')} autoComplete="address-level2" /></Field>
          </div>
          <div className="two">
            <Field name="size" label="Plot or home size (sq ft)"><input {...bind('size')} inputMode="numeric" /></Field>
            <Field name="budget" label="Budget range"><select {...bind('budget')}><option value="">Prefer to discuss</option>{['Under ₹10 lakh', '₹10 to 25 lakh', '₹25 to 50 lakh', '₹50 lakh to 1 crore', 'Above ₹1 crore'].map((o) => <option key={o}>{o}</option>)}</select></Field>
          </div>
        </> : <Field name="course" label="Course"><select {...bind('course')}><option value="">Help me choose</option>{courses.map((o) => <option key={o}>{o}</option>)}</select></Field>}
        <Field name="message" label="Anything else? (optional)"><textarea {...bind('message')} rows={3} /></Field>
        <Send pending={pending} done={state.status === 'done'}>{mode === 'project' ? 'Request a consultation' : 'Ask about this course'}</Send>
        <p className="fine">We use your details only to reply to you. <a href="/privacy">Privacy</a></p>
      </form>
    </div>
  );
}

export function InternshipForm() {
  const { state, action, pending, form, e } = useLead('internship');
  const [file, setFile] = useState('');
  const [v, setV] = useState<Record<string, string>>({});
  const bind = (n: string) => ({ ...a11y(n, e[n]), value: v[n] ?? '', onChange: (x: { target: { value: string } }) => setV({ ...v, [n]: x.target.value }) });
  if (state.status === 'done') return <div className="done" role="status"><span className="stamp-big">Received</span><h3>Your application is with us</h3><p>We will write to you when internship places open.</p></div>;
  return (
    <form ref={form} action={action} className="form boxed" noValidate>
      <input type="hidden" name="kind" value="internship" /><Trap /><FormErr m={e.form} />
      <div className="two"><Field name="name" label="Your name" error={e.name}><input {...bind('name')} autoComplete="name" /></Field><Field name="college" label="College" error={e.college}><input {...bind('college')} autoComplete="organization" /></Field></div>
      <div className="two"><Field name="phone" label="Phone or WhatsApp" error={e.phone}><input {...bind('phone')} type="tel" autoComplete="tel" /></Field><Field name="email" label="Email (optional)" error={e.email}><input {...bind('email')} type="email" autoComplete="email" /></Field></div>
      <Field name="portfolio" label="Portfolio link (optional)"><input {...bind('portfolio')} type="url" placeholder="behance.net/yourname" /></Field>
      <Field name="resume" label="Resume (optional)" error={e.resume} hint="PDF or Word, up to 4 MB"><span className="file"><input {...a11y('resume', e.resume)} type="file" accept=".pdf,.doc,.docx" onChange={(x) => setFile(x.target.files?.[0]?.name ?? '')} /><span>{file || 'Choose a file'}</span></span></Field>
      <Field name="message" label="What do you want to learn? (optional)"><textarea {...bind('message')} rows={3} /></Field>
      <Send pending={pending} done={false}>Send application</Send>
    </form>
  );
}

export function GuideForm() {
  const router = useRouter();
  const { state, action, pending, form, e } = useLead('guide', () => { setTimeout(() => router.push('/journal/kitchen-guide'), 900); });
  return (
    <form ref={form} action={action} className="form guide-form" noValidate>
      <input type="hidden" name="kind" value="guide" /><Trap /><FormErr m={e.form} />
      <Field name="name" label="Your name" error={e.name}><input {...a11y('name', e.name)} autoComplete="name" /></Field>
      <Field name="email" label="Email" error={e.email}><input {...a11y('email', e.email)} type="email" autoComplete="email" /></Field>
      <Send pending={pending} done={state.status === 'done'} sent="Opening">Open the free guide</Send>
    </form>
  );
}
