export const KINDS = ['project', 'course', 'internship', 'guide', 'estimate'] as const;
export type Kind = (typeof KINDS)[number];
export type LeadInput = { kind: Kind; name: string; phone: string | null; email: string | null; details: Record<string, string> };
export type Errors = Record<string, string>;

const DETAIL_KEYS = ['projectType', 'location', 'size', 'budget', 'message', 'college', 'portfolio', 'course', 'level', 'finish', 'estimate', 'style'] as const;
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max) : '');

export function parseLead(get: (k: string) => unknown): { ok: true; lead: LeadInput } | { ok: false; errors: Errors } {
  const errors: Errors = {};
  const kind = clean(get('kind'), 20) as Kind;
  if (!KINDS.includes(kind)) errors.form = 'Reload the page and try again.';
  const name = clean(get('name'), 120);
  if (name.length < 2) errors.name = 'Enter your name.';
  const rawPhone = clean(get('phone'), 40);
  const phone = rawPhone.replace(/[^\d+]/g, '');
  const n = phone.replace(/\D/g, '');
  if (rawPhone && (n.length < 8 || n.length > 15)) errors.phone = 'Enter a phone number with 8 to 15 digits.';
  const email = clean(get('email'), 160).toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Enter an email like name@example.com.';
  if (kind === 'guide') { if (!email && !errors.email) errors.email = 'Enter your email.'; }
  else if (!rawPhone) errors.phone = 'Enter your phone or WhatsApp number.';
  const details: Record<string, string> = {};
  for (const k of DETAIL_KEYS) { const v = clean(get(k), k === 'message' ? 2000 : 200); if (v) details[k] = v; }
  if (details.portfolio && !/^https?:\/\//i.test(details.portfolio)) details.portfolio = 'https://' + details.portfolio;
  if (kind === 'internship' && !details.college) errors.college = 'Enter your college.';
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, lead: { kind, name, phone: phone || null, email: email || null, details } };
}

const EXT: Record<string, string> = { pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
export function checkResume(f: { name: string; size: number }): { ext: string; type: string } | { error: string } {
  const ext = f.name.split('.').pop()?.toLowerCase() ?? '';
  if (!EXT[ext]) return { error: 'Upload a PDF or Word file.' };
  if (f.size > 4 * 1024 * 1024) return { error: 'Upload a file smaller than 4 MB.' };
  return { ext, type: EXT[ext] };
}
