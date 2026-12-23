import test from 'node:test';
import assert from 'node:assert/strict';
import { checkResume, parseLead } from '../lib/lead.ts';
import { estimate, inrRange, parseRate } from '../lib/estimate.ts';
import { chatLink, ld } from '../lib/site.ts';

const get = (o: Record<string, unknown>) => (k: string) => o[k];
test('project enquiry is accepted and unknown fields are dropped', () => {
  const r = parseLead(get({ kind: 'project', name: ' Asha ', phone: '+91 98765-43210', size: '1200', status: 'won' }));
  assert.ok(r.ok); assert.equal(r.lead.name, 'Asha'); assert.equal(r.lead.phone, '+919876543210'); assert.equal(r.lead.email, null); assert.deepEqual(r.lead.details, { size: '1200' });
});
test('missing or wrong details give clear errors', () => {
  const r = parseLead(get({ kind: 'project', name: '', phone: '12', email: 'x@' })); assert.ok(!r.ok); assert.deepEqual(Object.keys(r.errors).sort(), ['email', 'name', 'phone']);
  const k = parseLead(get({ kind: 'hack', name: 'Asha', phone: '9876543210' })); assert.ok(!k.ok && k.errors.form);
});
test('guide needs email, internship needs college', () => {
  const g = parseLead(get({ kind: 'guide', name: 'Asha' })); assert.ok(!g.ok && g.errors.email && !g.errors.phone);
  const i = parseLead(get({ kind: 'internship', name: 'Asha', phone: '9876543210' })); assert.ok(!i.ok && i.errors.college);
});
test('long text is cut and links are made safe', () => {
  const r = parseLead(get({ kind: 'internship', name: 'Asha', phone: '9876543210', college: 'RV', portfolio: 'javascript:alert(1)', message: 'a'.repeat(5000) }));
  assert.ok(r.ok); assert.equal(r.lead.details.message.length, 2000); assert.match(r.lead.details.portfolio, /^https:\/\//);
});
test('resume rules', () => { assert.ok('ext' in checkResume({ name: 'cv.PDF', size: 10 })); assert.ok('error' in checkResume({ name: 'cv.exe', size: 10 })); assert.ok('error' in checkResume({ name: 'cv.pdf', size: 5e6 })); });
test('estimates', () => {
  assert.equal(parseRate(''), null); assert.deepEqual(parseRate('1,800 - 2,200'), [1800, 2200]); assert.deepEqual(parseRate('2200-1800'), [1800, 2200]);
  assert.equal(estimate(1000, ''), null); assert.equal(inrRange(estimate(1000, '1500-2500')!), '₹15 lakh to ₹25 lakh'); assert.equal(inrRange(estimate(6000, '2000')!), '₹1.2 crore');
});
test('chat link always works', () => {
  assert.match(chatLink({ whatsapp: '', instagram: 'x' }).href, /ig\.me\/m\/x/); assert.match(chatLink({ whatsapp: '98765 43210', instagram: 'x' }).href, /wa\.me\/919876543210/);
});
test('structured data cannot break out of its tag', () => assert.ok(!ld({ a: '</script>' }).__html.includes('</script>')));
