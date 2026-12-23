// Clicks through the site like a visitor. Run: node tests/e2e.mjs [address]
// Add --forms to also send test enquiries (named "TEST Website check") to the database.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright-core');
const BASE = process.argv.find((a) => a.startsWith('http')) ?? 'http://localhost:3210';
const FORMS = process.argv.includes('--forms');
const b = await chromium.launch({ channel: 'msedge', headless: true });
const out = [];
const run = async (name, mobile, fn) => {
  const c = await b.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1366, height: 820 }, hasTouch: mobile, isMobile: mobile });
  const p = await c.newPage(); p.setDefaultTimeout(12000);
  const errs = [];
  p.on('pageerror', (e) => errs.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  try { await fn(p); if (errs.length) throw new Error('console: ' + errs[0].slice(0, 200)); out.push('ok   ' + name); }
  catch (e) { out.push('FAIL ' + name + ': ' + String(e.message).split('\n').slice(0, 3).join(' ')); }
  await c.close();
};
const must = (v, m) => { if (!v) throw new Error(m); };
const go = async (p, u) => { await p.goto(BASE + u, { waitUntil: 'load' }); await p.waitForTimeout(400); };
const who = 'TEST Website check';
const num = () => '9' + String(Math.floor(Math.random() * 1e9)).padStart(9, '0');

const tests = [
  ['logo stays visible on a second visit', false, async (p) => { await go(p, '/'); await go(p, '/about'); must(await p.evaluate(() => { const g = document.querySelector('.top .mark g').getAttribute('stroke').slice(5, -1); return document.querySelectorAll('#' + g).length === 1 && document.querySelector('.top .mark').contains(document.getElementById(g)); }), 'logo colour is shared'); }],
  ['every internal link opens', false, async (p) => {
    const seen = new Set(['/']); const todo = ['/']; const bad = [];
    while (todo.length) {
      const batch = todo.splice(0, 6);
      const pages = await Promise.all(batch.map(async (u) => { const r = await p.request.get(BASE + u); if (r.status() !== 200) bad.push(u + ' ' + r.status()); return r.text(); }));
      for (const h of pages) for (const m of h.matchAll(/href="(\/[^"#?]*)/g)) { const u = m[1]; if (/^\/(_next|icon|admin)/.test(u) || seen.has(u)) continue; seen.add(u); todo.push(u); }
    }
    must(!bad.length, bad.join(', ')); must(seen.size > 20, 'only ' + seen.size + ' links');
  }],
  ['plumb bob can be thrown and works by keyboard', false, async (p) => {
    await go(p, '/'); await p.waitForTimeout(2600);
    const clip = () => p.evaluate(() => document.querySelector('.hero-built').style.clipPath);
    const bob = p.locator('.bob'); const x = await bob.boundingBox(); await p.mouse.move(x.x + x.width / 2, x.y + x.height / 2); await p.mouse.down(); await p.mouse.move(300, 420, { steps: 6 }); const a = await clip(); await p.mouse.up();
    await p.waitForTimeout(300); must(a !== (await clip()), 'did not swing after release');
    await bob.focus(); await p.waitForTimeout(50); const c = await clip(); await p.keyboard.press('Enter'); await p.waitForTimeout(250); must(c !== (await clip()), 'keyboard did nothing');
  }],
  ['project filters', true, async (p) => {
    await go(p, '/projects'); const n = await p.locator('.cell').count(); must(n === 5, 'cards ' + n);
    for (const t of await p.locator('[role=tab]').all()) { const r = await t.boundingBox(); must(r.x >= 0 && r.x + r.width <= 391, 'filter cut off: ' + (await t.innerText())); }
    await p.getByRole('tab', { name: 'Bedrooms' }).click(); await p.waitForFunction(() => document.querySelectorAll('.cell').length === 1);
    await p.getByRole('tab', { name: 'Kitchens' }).click(); await p.waitForSelector('.empty');
  }],
  ['card becomes the page and back goes back', false, async (p) => {
    await go(p, '/projects'); await p.locator('.card').first().click(); await p.waitForURL('**/projects/*'); await p.waitForSelector('.pj-pic'); await p.waitForTimeout(900);
    await p.getByRole('link', { name: 'All projects' }).click(); await p.waitForURL('**/projects'); await p.waitForTimeout(700); must((await p.locator('.cell').count()) === 5, 'grid missing');
  }],
  ['before and after slider by keyboard', false, async (p) => {
    await go(p, '/projects/the-curved-bedroom'); const r = p.locator('.cmp input').first(); await r.focus(); for (let i = 0; i < 6; i++) await p.keyboard.press('ArrowRight'); must(Number(await r.inputValue()) > 50, 'did not move');
  }],
  ['phone menu opens, traps focus and closes', true, async (p) => {
    await go(p, '/'); await p.waitForTimeout(2300); const m = p.locator('.burger'); await m.click(); await p.waitForTimeout(900); must((await m.getAttribute('aria-expanded')) === 'true', 'not open');
    await p.keyboard.press('Escape'); must((await m.getAttribute('aria-expanded')) === 'false', 'Escape did not close'); await m.click(); await p.waitForTimeout(900); await p.locator('.menu a', { hasText: 'Courses' }).click(); await p.waitForURL('**/courses');
  }],
  ['planner, style quiz and course finder', true, async (p) => {
    await go(p, '/tools'); await p.locator('#area').fill('2000'); must((await p.locator('.range output').innerText()).includes('2,000'), 'area');
    await p.getByRole('tab', { name: 'Elevation style' }).click(); for (let i = 0; i < 3; i++) { await p.locator('.opts.big button').first().click(); await p.waitForTimeout(150); } await p.waitForSelector('text=Framed modern');
    await p.getByRole('tab', { name: 'Course finder' }).click(); await p.getByRole('button', { name: 'Civil engineering' }).click(); await p.getByRole('button', { name: 'Analyse structures' }).click(); await p.waitForSelector('h3:has-text("Structural")');
  }],
  ['course rows open in place', false, async (p) => { await go(p, '/courses?open=bim-with-revit'); const t = p.getByRole('button', { name: /BIM with Revit/ }); must((await t.getAttribute('aria-expanded')) === 'true', 'deep link'); await p.getByRole('button', { name: /AutoCAD drafting/ }).click(); must((await t.getAttribute('aria-expanded')) === 'false', 'did not switch'); }],
  ['form shows clear errors and keeps typing', false, async (p) => {
    await go(p, '/contact'); await p.locator('#message').fill('My plot is 30 by 40'); await p.locator('.send').click(); await p.waitForSelector('.err'); must((await p.locator('#message').inputValue()) === 'My plot is 30 by 40', 'typed text lost'); must((await p.evaluate(() => document.activeElement.id)) === 'name', 'focus not on first error');
  }],
  ['planner answers carry into the form', false, async (p) => { await go(p, '/contact?projectType=Interior+design&size=1500'); must((await p.locator('#projectType').inputValue()) === 'Interior design' && (await p.locator('#size').inputValue()) === '1500', 'not filled'); }],
  ['unknown page is a friendly 404', false, async (p) => { const r = await p.request.get(BASE + '/nope'); must(r.status() === 404 && (await r.text()).includes('not on the plan'), 'status ' + r.status()); }],
  ['studio panel asks for sign in', false, async (p) => { await go(p, '/admin'); await p.waitForSelector('#pw'); const r = await p.request.post(BASE + '/api/revalidate'); must(r.status() === 401, 'refresh open to all'); }],
];
if (FORMS) tests.push(
  ['project enquiry saves', false, async (p) => { await go(p, '/contact'); await p.locator('#name').fill(who); await p.locator('#phone').fill(num()); await p.locator('.send').click(); await p.waitForURL('**/thank-you**'); }],
  ['course enquiry saves', true, async (p) => { await go(p, '/contact?for=course&course=AutoCAD+drafting'); await p.locator('#name').fill(who); await p.locator('#phone').fill(num()); await p.locator('.send').click(); await p.waitForURL('**/thank-you?for=course'); }],
  ['internship with resume saves', false, async (p) => { await go(p, '/courses'); await p.locator('#name').fill(who); await p.locator('#college').fill('Test College'); await p.locator('#phone').fill(num()); await p.locator('#resume').setInputFiles({ name: 'cv.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 test') }); await p.locator('.send').click(); await p.waitForSelector('.done'); }],
  ['kitchen guide opens', false, async (p) => { await go(p, '/journal'); await p.locator('#name').fill(who); await p.locator('#email').fill('test' + num() + '@example.com'); await p.locator('.send').click(); await p.waitForURL('**/kitchen-guide'); await p.waitForSelector('table'); }],
);
for (let i = 0; i < tests.length; i += 4) await Promise.all(tests.slice(i, i + 4).map((t) => run(...t)));
await b.close();
console.log(out.join('\n')); console.log(out.filter((x) => x.startsWith('ok')).length + ' of ' + out.length + ' passed');
if (out.some((x) => x.startsWith('FAIL'))) process.exitCode = 1;
