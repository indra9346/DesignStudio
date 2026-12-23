// Exercises the studio panel with a pretend admin and a pretend database, so nothing real changes.
// Run: node tests/panel.mjs [address] [screenshot.png]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright-core');
const BASE = process.argv.find((a) => a.startsWith('http')) ?? 'http://localhost:3210';
const shot = process.argv.find((a) => a.endsWith('.png'));
const b = await chromium.launch({ channel: 'msedge', headless: true });
const p = await (await b.newContext({ viewport: { width: 1280, height: 860 } })).newPage(); p.setDefaultTimeout(9000);
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
const user = { id: '11111111-1111-1111-1111-111111111111', email: 'admin@example.test', aud: 'authenticated', role: 'authenticated', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01' };
const session = { access_token: 'x.y.z', refresh_token: 'r', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user };
let rows = [
  { id: 'a', type: 'settings', slug: 'site', position: 0, published: true, data: { instagram: 'squarefeetdesignstudios' } },
  { id: 'b', type: 'project', slug: 'one', position: 0, published: true, data: { title: 'House one', cover: '/img/corner.webp', category: ['Elevations'] } },
  { id: 'c', type: 'project', slug: 'two', position: 1, published: false, data: { title: 'House two', cover: '/img/court.webp', category: [] } },
];
const leads = [{ id: 'l', created_at: new Date().toISOString(), kind: 'project', name: 'Asha', phone: '9876543210', email: null, details: { size: '1200', message: 'Corner plot' }, resume_path: null, status: 'new', notes: null }];
const writes = [];
await p.addInitScript((s) => localStorage.setItem('sqft-studio', JSON.stringify(s)), session);
await p.route('**/*.supabase.co/**', async (r) => {
  const q = r.request(), u = new URL(q.url()), m = q.method(); const json = (d, s = 200) => r.fulfill({ status: s, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, body: JSON.stringify(d) });
  if (m === 'OPTIONS') return json({});
  if (u.pathname.endsWith('sqft_is_admin')) return json(true);
  if (u.pathname.includes('/storage/')) { writes.push('photo'); return json({ Key: 'x', path: 'x' }); }
  if (u.pathname.endsWith('sqft_leads')) { if (m === 'PATCH') { writes.push(q.postDataJSON()); return r.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*' } }); } return json(leads); }
  if (u.pathname.endsWith('sqft_content')) {
    if (m === 'GET') return json(rows);
    const d = q.postDataJSON?.() ?? {}; writes.push({ m, ...d }); const id = u.searchParams.get('id')?.slice(3);
    if (m === 'POST') { const n = { id: 'n' + rows.length, ...d }; rows.push(n); return json(n, 201); }
    if (m === 'PATCH') { rows = rows.map((x) => (x.id === id ? { ...x, ...d } : x)); return json(rows.find((x) => x.id === id)); }
    if (m === 'DELETE') { rows = rows.filter((x) => x.id !== id); return r.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*' } }); }
  }
  return json(user);
});
await p.route('**/api/revalidate', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
p.on('dialog', (d) => d.accept());
const must = (v, m) => { if (!v) throw new Error(m); console.log('ok   ' + m); };
try {
  await p.goto(BASE + '/admin'); await p.locator('.a-lead summary').click(); await p.getByRole('button', { name: 'contacted' }).click(); await p.waitForTimeout(300);
  must(writes.some((w) => w.status === 'contacted'), 'enquiry status saves');
  await p.getByRole('button', { name: 'Projects', exact: true }).click(); must((await p.locator('.a-list li').count()) === 2, 'projects listed, hidden one included');
  await p.getByRole('button', { name: 'Move House two up' }).click(); await p.waitForTimeout(400); must(writes.filter((w) => 'position' in w && !w.type).length === 2, 'order saves');
  await p.getByRole('button', { name: 'Add project' }).click(); await p.locator('#f-title').fill('New Home!'); await p.locator('#f-body').fill('Line one');
  await p.locator('input[type=file]').first().setInputFiles({ name: 'p.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64') });
  await p.waitForSelector('.a-photo img'); must(writes.includes('photo'), 'photo uploads');
  if (shot) await p.screenshot({ path: shot });
  await p.getByRole('button', { name: 'Save' }).click(); await p.waitForSelector('text=Saved and live'); const w = writes.find((x) => x.m === 'POST'); must(w.slug === 'new-home' && w.data.title === 'New Home!' && w.data.cover.includes('sqft-media'), 'new project saves with a clean web address');
  await p.getByRole('button', { name: /Delete this project/ }).click(); await p.waitForSelector('text=Deleted.'); must(!rows.some((x) => x.slug === 'new-home'), 'delete works');
  await p.getByRole('button', { name: 'Site details' }).click(); await p.locator('#f-whatsapp').fill('+91 98765 43210'); await p.getByRole('button', { name: 'Save' }).click(); await p.waitForSelector('text=Saved and live'); must(rows[0].data.whatsapp === '+91 98765 43210', 'site details save');
  must(!errs.length, 'no page errors ' + errs.join(' '));
} catch (e) { console.log('FAIL ' + e.message.split('\n').slice(0, 3).join(' ')); process.exitCode = 1; }
await b.close();
