'use client';
import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Mark, Wordmark } from '@/components/Logo';
import { seedSettings } from '@/lib/seed';
import type { Compare, ContentType, Row, Shot } from '@/lib/types';
import { SCHEMA, SETTINGS, slugify, type F } from './schema';

type Lead = { id: string; created_at: string; kind: string; name: string; phone: string | null; email: string | null; details: Record<string, string>; resume_path: string | null; status: string; notes: string | null };
type Tab = 'leads' | keyof typeof SCHEMA | 'settings';
const TABS: [Tab, string][] = [['leads', 'Enquiries'], ['project', 'Projects'], ['course', 'Courses'], ['post', 'Journal'], ['testimonial', 'Client words'], ['settings', 'Site details']];
const LABEL: Record<string, string> = { projectType: 'Needs', location: 'Location', size: 'Size (sq ft)', budget: 'Budget', message: 'Message', college: 'College', portfolio: 'Portfolio', course: 'Course' };
let client: SupabaseClient | null = null;
const db = () => (client ??= createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_KEY!, { auth: { storageKey: 'sqft-studio' } }));

/** Shrinks photos to web size before upload, so the site stays fast. */
async function upload(file: File): Promise<string> {
  const bmp = await createImageBitmap(file); const s = Math.min(1, 2000 / Math.max(bmp.width, bmp.height)); const c = document.createElement('canvas'); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s); c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error('This photo could not be read.'))), 'image/webp', 0.84));
  const path = `${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.webp`; const r = await db().storage.from('sqft-media').upload(path, blob, { contentType: blob.type, cacheControl: '31536000' }); if (r.error) throw r.error;
  return db().storage.from('sqft-media').getPublicUrl(path).data.publicUrl;
}
function Photo({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  const [busy, setBusy] = useState(false), [err, setErr] = useState('');
  return <div className="a-photo">{value ? <img src={value} alt="" /> : <span className="a-none">No photo</span>}<label className="a-btn">{busy ? 'Uploading' : value ? 'Replace photo' : 'Upload photo'}<input type="file" accept="image/jpeg,image/png,image/webp" aria-label={label} disabled={busy} onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (!f) return; setBusy(true); setErr(''); try { onChange(await upload(f)); } catch (x) { setErr(`The photo did not upload. ${(x as Error).message}`); } setBusy(false); }} /></label>{err && <p className="a-err" role="alert">{err}</p>}</div>;
}
function Input({ f, v, set }: { f: F; v: unknown; set: (v: unknown) => void }) {
  const id = `f-${f.k}`; const s = typeof v === 'string' ? v : '';
  const move = <T,>(l: T[], i: number, d: number) => { const n = [...l]; const j = i + d; if (j < 0 || j >= n.length) return l; [n[i], n[j]] = [n[j], n[i]]; return n; };
  let el;
  if (f.kind === 'area') el = <textarea id={id} rows={f.k === 'body' ? 14 : 3} value={s} onChange={(e) => set(e.target.value)} />;
  else if (f.kind === 'image') el = <Photo label={f.label} value={s} onChange={set} />;
  else if (f.kind === 'date') el = <input id={id} type="date" value={s} onChange={(e) => set(e.target.value)} />;
  else if (f.kind === 'select') el = <select id={id} value={s} onChange={(e) => set(e.target.value || undefined)}>{f.options!.map((o) => <option key={o} value={o}>{o || 'None'}</option>)}</select>;
  else if (f.kind === 'list') el = <ListInput id={id} v={(v as string[]) ?? []} set={set} />;
  else if (f.kind === 'tags') { const l = (v as string[]) ?? []; el = <div className="a-tags" role="group" aria-label={f.label}>{f.options!.map((o) => <button type="button" key={o} aria-pressed={l.includes(o)} onClick={() => set(l.includes(o) ? l.filter((x) => x !== o) : [...l, o])}>{o}</button>)}</div>; }
  else if (f.kind === 'shots') { const l = (v as Shot[]) ?? []; const up = (i: number, p: Partial<Shot>) => set(l.map((x, n) => (n === i ? { ...x, ...p } : x)));
    el = <div className="a-many">{l.map((g, i) => <div key={i} className="a-sub"><Photo label={`Photo ${i + 1}`} value={g.src} onChange={(src) => up(i, { src })} /><div><input aria-label="Caption" placeholder="Caption" value={g.caption ?? ''} onChange={(e) => up(i, { caption: e.target.value })} /><input aria-label="Describe the photo" placeholder="Describe the photo" value={g.alt} onChange={(e) => up(i, { alt: e.target.value })} /><button type="button" className="a-link" onClick={() => set(move(l, i, -1))} disabled={!i}>Move up</button><button type="button" className="a-link" onClick={() => set(l.filter((_, n) => n !== i))}>Remove</button></div></div>)}<button type="button" className="a-btn" onClick={() => set([...l, { src: '', alt: '', caption: '' }])}>Add a photo</button></div>; }
  else if (f.kind === 'compares') { const l = (v as Compare[]) ?? []; const up = (i: number, p: Partial<Compare>) => set(l.map((x, n) => (n === i ? { ...x, ...p } : x)));
    el = <div className="a-many">{l.map((g, i) => <div key={i} className="a-sub wide"><input aria-label="Slider title" placeholder="Slider title" value={g.title} onChange={(e) => up(i, { title: e.target.value })} /><Photo label="Before photo" value={g.before} onChange={(before) => up(i, { before })} /><input aria-label="Before label" placeholder="Before label" value={g.beforeLabel} onChange={(e) => up(i, { beforeLabel: e.target.value })} /><Photo label="After photo" value={g.after} onChange={(after) => up(i, { after })} /><input aria-label="After label" placeholder="After label" value={g.afterLabel} onChange={(e) => up(i, { afterLabel: e.target.value })} /><button type="button" className="a-link" onClick={() => set(l.filter((_, n) => n !== i))}>Remove slider</button></div>)}<button type="button" className="a-btn" onClick={() => set([...l, { title: 'Before and after', before: '', after: '', beforeLabel: 'Before', afterLabel: 'After' }])}>Add a slider</button></div>; }
  else el = <input id={id} value={s} onChange={(e) => set(e.target.value)} />;
  const group = ['tags', 'shots', 'compares', 'image'].includes(f.kind ?? '');
  return <div className="a-field">{group ? <span className="a-lab">{f.label}</span> : <label htmlFor={id}>{f.label}</label>}{f.help && <small>{f.help}</small>}{el}</div>;
}
function ListInput({ id, v, set }: { id: string; v: string[]; set: (v: unknown) => void }) { const [t, setT] = useState(v.join(', ')); return <input id={id} value={t} onChange={(e) => { setT(e.target.value); set(e.target.value.split(',').map((x) => x.trim()).filter(Boolean)); }} />; }

function Login() {
  const [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  return <main className="a-login"><Mark draw /><h1>Studio panel</h1><form onSubmit={async (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); setBusy(true); setErr(''); const { error } = await db().auth.signInWithPassword({ email: String(f.get('email')), password: String(f.get('password')) }); if (error) setErr(/invalid/i.test(error.message) ? 'That email and password do not match.' : `Sign in failed. ${error.message}`); setBusy(false); }}>
    <div className="a-field"><label htmlFor="em">Email</label><input id="em" name="email" type="email" autoComplete="username" required /></div><div className="a-field"><label htmlFor="pw">Password</label><input id="pw" name="password" type="password" autoComplete="current-password" required /></div>{err && <p className="a-err" role="alert">{err}</p>}<button className="a-btn main" disabled={busy}>{busy ? 'Signing in' : 'Sign in'}</button></form></main>;
}

export function Panel() {
  const [ses, setSes] = useState<Session | null | undefined>(undefined), [admin, setAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>('leads'), [rows, setRows] = useState<Row[]>([]), [leads, setLeads] = useState<Lead[]>([]);
  const [edit, setEdit] = useState<Partial<Row> & { data: Record<string, unknown> } | null>(null), [dirty, setDirty] = useState(false), [msg, setMsg] = useState<{ t: string; bad?: boolean } | null>(null), [busy, setBusy] = useState(false);
  useEffect(() => { db().auth.getSession().then(({ data }) => setSes(data.session)); const { data } = db().auth.onAuthStateChange((_, s) => setSes(s)); return () => data.subscription.unsubscribe(); }, []);
  const uid = ses?.user.id;
  const load = useCallback(async () => { const [c, l] = await Promise.all([db().from('sqft_content').select('*').order('position').order('slug'), db().from('sqft_leads').select('*').order('created_at', { ascending: false }).limit(500)]); if (c.error || l.error) setMsg({ t: 'Could not load. Check your connection and reload.', bad: true }); setRows((c.data as Row[]) ?? []); setLeads((l.data as Lead[]) ?? []); }, []);
  useEffect(() => { if (!uid) { setAdmin(null); return; } db().rpc('sqft_is_admin').then(({ data }) => { setAdmin(data === true); if (data === true) load(); }); }, [uid, load]);
  useEffect(() => { if (!dirty) return; const f = (e: BeforeUnloadEvent) => e.preventDefault(); addEventListener('beforeunload', f); return () => removeEventListener('beforeunload', f); }, [dirty]);
  const list = useMemo(() => rows.filter((r) => r.type === tab), [rows, tab]);
  if (ses === undefined || (ses && admin === null)) return <main className="a-login"><Mark draw /><p>Opening the studio panel</p></main>;
  if (!ses) return <Login />;
  if (!admin) return <main className="a-login"><Mark /><h1>No access yet</h1><p>{ses.user.email} is signed in but is not a studio admin. Ask the person who set up the site to add you.</p><button className="a-btn" onClick={() => db().auth.signOut({ scope: 'local' })}>Sign out</button></main>;

  const refresh = async () => { const t = (await db().auth.getSession()).data.session?.access_token; const r = await fetch('/api/revalidate', { method: 'POST', headers: { Authorization: `Bearer ${t}` } }).catch(() => null); return !!r?.ok; };
  const go = (t: Tab) => { if (dirty && !confirm('Leave without saving your changes?')) return; setDirty(false); setMsg(null); setTab(t); const s = rows.find((r) => r.type === 'settings'); setEdit(t === 'settings' ? { id: s?.id, type: 'settings', slug: 'site', data: { ...seedSettings, ...s?.data } } : null); };
  const change = (p: Record<string, unknown>) => { setEdit((e) => e && { ...e, data: { ...e.data, ...p } }); setDirty(true); setMsg(null); };
  const save = async () => {
    if (!edit) return; setBusy(true); setMsg(null); const type = edit.type as ContentType; const s = type === 'settings' ? null : SCHEMA[type];
    const title = s ? String(edit.data[s.title] ?? '').trim() : 'site'; if (!title) { setBusy(false); setMsg({ t: `Add a ${s!.fields[0].label.toLowerCase()} first.`, bad: true }); return; }
    const data = { ...edit.data }; if (Array.isArray(data.gallery)) data.gallery = (data.gallery as Shot[]).filter((g) => g.src); if (Array.isArray(data.compares)) data.compares = (data.compares as Compare[]).filter((g) => g.before && g.after);
    let slug = edit.slug || slugify(title) || `item-${Date.now()}`; if (!edit.id && type !== 'settings') { const taken = new Set(rows.filter((r) => r.type === type).map((r) => r.slug)); const b = slug; for (let i = 2; taken.has(slug); i++) slug = `${b}-${i}`; }
    const row = { type, slug, data, published: edit.published ?? true, position: edit.position ?? 0, updated_at: new Date().toISOString() };
    const r = edit.id ? await db().from('sqft_content').update(row).eq('id', edit.id).select().single() : await db().from('sqft_content').insert(row).select().single();
    if (r.error) { setBusy(false); setMsg({ t: `Not saved. ${r.error.message}`, bad: true }); return; }
    setEdit(r.data as Row); setDirty(false); await load(); const live = await refresh(); setBusy(false); setMsg({ t: live ? 'Saved and live on the website.' : 'Saved. It will show on the website within five minutes.' });
  };
  const remove = async () => { if (!edit?.id || !confirm('Delete this for good? To hide it instead, untick “Show on website” and save.')) return; const r = await db().from('sqft_content').delete().eq('id', edit.id); if (r.error) { setMsg({ t: `Not deleted. ${r.error.message}`, bad: true }); return; } setEdit(null); setDirty(false); await load(); await refresh(); setMsg({ t: 'Deleted.' }); };
  const order = async (i: number, d: number) => { const n = [...list]; const j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; const rs = await Promise.all(n.map((r, k) => db().from('sqft_content').update({ position: k }).eq('id', r.id))); if (rs.some((r) => r.error)) setMsg({ t: 'The order was not saved. Try again.', bad: true }); await load(); await refresh(); };
  const lead = async (id: string, p: Partial<Lead>) => { const r = await db().from('sqft_leads').update(p).eq('id', id); if (r.error) setMsg({ t: 'Not saved. Try again.', bad: true }); else setLeads((l) => l.map((x) => (x.id === id ? { ...x, ...p } : x))); };
  const resume = async (p: string) => { const r = await db().storage.from('sqft-resumes').createSignedUrl(p, 120, { download: true }); if (r.data) location.assign(r.data.signedUrl); else setMsg({ t: 'The resume could not be opened.', bad: true }); };
  const csv = () => { const q = (s: unknown) => { let v = String(s ?? ''); if (/^[=+\-@\t]/.test(v)) v = `'${v}`; return `"${v.replace(/"/g, '""')}"`; }; const keys = Object.keys(LABEL); const t = [['Date', 'Type', 'Name', 'Phone', 'Email', 'Status', 'Notes', ...keys.map((k) => LABEL[k])], ...leads.map((l) => [l.created_at, l.kind, l.name, l.phone, l.email, l.status, l.notes, ...keys.map((k) => l.details[k])])].map((r) => r.map(q).join(',')).join('\r\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + t], { type: 'text/csv' })); a.download = `enquiries-${new Date().toISOString().slice(0, 10)}.csv`; a.click(); URL.revokeObjectURL(a.href); };
  const sc = tab !== 'leads' && tab !== 'settings' ? SCHEMA[tab] : null;
  return <div className="a"><aside><div className="brand"><Mark /><Wordmark /></div><nav aria-label="Studio panel">{TABS.map(([t, l]) => <button key={t} aria-current={tab === t ? 'page' : undefined} onClick={() => go(t)}>{l}{t === 'leads' && leads.some((x) => x.status === 'new') && <b>{leads.filter((x) => x.status === 'new').length}</b>}</button>)}</nav><div><a href="/" target="_blank">View website</a><button onClick={() => db().auth.signOut({ scope: 'local' })}>Sign out</button></div></aside>
    <main>{msg && <p className={`a-msg ${msg.bad ? 'bad' : ''}`} role={msg.bad ? 'alert' : 'status'}>{msg.t}</p>}
      {tab === 'leads' && <><header><h1>Enquiries</h1><div><button className="a-btn" onClick={load}>Refresh</button>{leads.length > 0 && <button className="a-btn" onClick={csv}>Download for Excel</button>}</div></header>{!leads.length && <p className="a-empty">No enquiries yet. They appear here as soon as someone sends a form.</p>}
        {leads.map((l) => <details key={l.id} className="a-lead"><summary><span className={`dot ${l.status}`} /><b>{l.name}</b><span>{l.kind}</span><time>{new Date(l.created_at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</time></summary><div><p>{l.phone && <><a href={`tel:${l.phone}`}>{l.phone}</a> <a href={`https://wa.me/${l.phone.replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}`} target="_blank" rel="noopener noreferrer">WhatsApp</a> </>}{l.email && <a href={`mailto:${l.email}`}>{l.email}</a>}</p><dl>{Object.entries(l.details).map(([k, v]) => <div key={k}><dt>{LABEL[k] ?? k}</dt><dd>{k === 'portfolio' && /^https?:\/\//i.test(v) ? <a href={v} target="_blank" rel="noopener noreferrer nofollow">{v}</a> : v}</dd></div>)}</dl>{l.resume_path && <button className="a-btn" onClick={() => resume(l.resume_path!)}>Download resume</button>}
          <div className="a-tags" role="group" aria-label="Status">{['new', 'contacted', 'won', 'closed'].map((s) => <button key={s} aria-pressed={l.status === s} onClick={() => lead(l.id, { status: s })}>{s}</button>)}</div><div className="a-field"><label htmlFor={`n-${l.id}`}>Private notes</label><textarea id={`n-${l.id}`} rows={2} defaultValue={l.notes ?? ''} onBlur={(e) => e.target.value !== (l.notes ?? '') && lead(l.id, { notes: e.target.value })} /></div></div></details>)}</>}
      {sc && !edit && <><header><h1>{sc.many}</h1><button className="a-btn main" onClick={() => { setMsg(null); setEdit({ type: tab as ContentType, position: list.length, published: true, data: structuredClone(sc.blank) }); }}>Add {sc.one}</button></header>{!list.length && <p className="a-empty">Nothing here yet. Add your first {sc.one}.</p>}
        <ul className="a-list">{list.map((r, i) => <li key={r.id}>{typeof r.data.cover === 'string' && r.data.cover && <img src={r.data.cover} alt="" />}<button className="a-open" onClick={() => { setMsg(null); setEdit(structuredClone(r)); }}><b>{String(r.data[sc.title])}</b>{!r.published && <span>Hidden</span>}</button><button aria-label={`Move ${String(r.data[sc.title])} up`} disabled={!i} onClick={() => order(i, -1)}>Up</button><button aria-label={`Move ${String(r.data[sc.title])} down`} disabled={i === list.length - 1} onClick={() => order(i, 1)}>Down</button></li>)}</ul></>}
      {edit && <form onSubmit={(e) => { e.preventDefault(); save(); }}><header>{sc ? <button type="button" className="a-link" onClick={() => { if (dirty && !confirm('Leave without saving your changes?')) return; setDirty(false); setMsg(null); setEdit(null); }}>Back to {sc.many.toLowerCase()}</button> : <h1>Site details</h1>}<button className="a-btn main" disabled={busy || !dirty}>{busy ? 'Saving' : 'Save'}</button></header>
        {sc && <h1>{String(edit.data[sc.title] || `New ${sc.one}`)}</h1>}
        {(sc?.fields ?? SETTINGS).map((f, i, all) => <div key={`${edit.id ?? 'new'}-${f.k}`}>{f.group && f.group !== all[i - 1]?.group && <h2>{f.group}</h2>}<Input f={f} v={edit.data[f.k]} set={(v) => change({ [f.k]: v })} /></div>)}
        {sc && <label className="a-check"><input type="checkbox" checked={edit.published ?? true} onChange={(e) => { setEdit({ ...edit, published: e.target.checked }); setDirty(true); }} />Show on website</label>}{sc && edit.id && <button type="button" className="a-link danger" onClick={remove}>Delete this {sc.one}</button>}</form>}
    </main></div>;
}
