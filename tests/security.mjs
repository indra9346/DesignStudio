// Checks what an ordinary visitor can and cannot do in the database.
// Run: node --env-file=.env.local tests/security.mjs
const U = process.env.NEXT_PUBLIC_SUPABASE_URL, K = process.env.NEXT_PUBLIC_SUPABASE_KEY;
const call = async (method, path, body, extra = {}) => {
  const r = await fetch(U + path, { method, headers: { apikey: K, 'Content-Type': 'application/json', ...extra }, body: body && JSON.stringify(body) });
  const t = await r.text();
  let j; try { j = JSON.parse(t); } catch { j = t; }
  return { s: r.status, j };
};
const results = [];
const check = (name, ok, info) => results.push({ ok, line: (ok ? 'ok   ' : 'FAIL ') + name + (ok ? '' : ' ' + JSON.stringify(info).slice(0, 200)) });
const none = (r) => r.s >= 400 || (Array.isArray(r.j) && r.j.length === 0);

const jobs = [
  async () => { const r = await call('GET', '/rest/v1/sqft_content?select=slug'); check('visitor reads published content', r.s === 200 && r.j.length >= 16, r); },
  async () => { const r = await call('GET', '/rest/v1/sqft_leads?select=*'); check('visitor cannot read enquiries', none(r), r); },
  async () => { const r = await call('GET', '/rest/v1/sqft_admins?select=*'); check('visitor cannot see admins', none(r), r); },
  async () => { const r = await call('POST', '/rest/v1/sqft_content', { type: 'post', slug: 'hacked', data: {} }); check('visitor cannot add content', r.s >= 400, r); },
  async () => { const r = await call('PATCH', '/rest/v1/sqft_content?slug=eq.site', { data: {} }, { Prefer: 'return=representation' }); check('visitor cannot change content', none(r), r); },
  async () => { const r = await call('DELETE', '/rest/v1/sqft_content?slug=eq.no-such-row', undefined, { Prefer: 'return=representation' }); check('visitor cannot delete content', none(r), r); },
  async () => { const r = await call('POST', '/rest/v1/sqft_admins', { user_id: '00000000-0000-0000-0000-000000000000' }); check('visitor cannot make an admin', r.s >= 400, r); },
  async () => { const r = await call('POST', '/rest/v1/rpc/sqft_is_admin', {}); check('visitor is not admin', r.j === false, r); },
  async () => { const r = await call('POST', '/storage/v1/object/list/sqft-resumes', { prefix: '', limit: 10 }); check('visitor cannot list resumes', none(r), r); },
  async () => { const r = await call('POST', '/storage/v1/object/sqft-media/x.webp', {}, { 'Content-Type': 'image/webp' }); check('visitor cannot upload site photos', r.s >= 400, r); },
  async () => { const r = await call('POST', '/rest/v1/sqft_leads', { kind: 'project', name: 'No contact' }); check('enquiry without phone or email refused', r.s >= 400, r); },
];
await Promise.all(jobs.map((j) => j()));
console.log(results.map((r) => r.line).join('\n'));
if (results.some((r) => !r.ok)) process.exitCode = 1;
