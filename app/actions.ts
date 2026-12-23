'use server';
import { after } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { checkResume, parseLead, type Errors } from '@/lib/lead';
import { sendLeadMail } from '@/lib/mail';
import { getSettings } from '@/lib/db';

export type LeadState = { status: 'idle' | 'done' | 'error'; errors?: Errors; at?: number };

export async function submitLead(_: LeadState, form: FormData): Promise<LeadState> {
  const fail = (errors: Errors): LeadState => ({ status: 'error', errors, at: Date.now() });
  // Hidden field that only bots fill in.
  if (form.get('company')) return { status: 'done', at: Date.now() };
  const parsed = parseLead((k) => form.get(k));
  if (!parsed.ok) return fail(parsed.errors);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_KEY;
  const down = 'Your message was not saved. Try again, or message us on Instagram.';
  if (!url || !key) return fail({ form: down });
  const db = createClient(url, key, { auth: { persistSession: false } });

  try {
    let resume_path: string | null = null;
    const file = form.get('resume');
    if (parsed.lead.kind === 'internship' && file instanceof File && file.size > 0) {
      const c = checkResume(file);
      if ('error' in c) return fail({ resume: c.error });
      resume_path = `${crypto.randomUUID()}.${c.ext}`;
      const up = await db.storage.from('sqft-resumes').upload(resume_path, file, { contentType: c.type });
      if (up.error) { console.error('resume upload', up.error.message); return fail({ resume: 'The file did not upload. Try again, or leave it out and share a link.' }); }
    }
    const { error } = await db.from('sqft_leads').insert({ ...parsed.lead, resume_path });
    if (error) {
      if (error.message.includes('sqft_too_many')) return fail({ form: 'We already have your messages from the last hour. We will reply soon.' });
      console.error('lead insert', error.code, error.message);
      return fail({ form: down });
    }
  } catch (e) { console.error('lead', e); return fail({ form: down }); }

  after(async () => sendLeadMail(parsed.lead, (await getSettings()).email));
  return { status: 'done', at: Date.now() };
}
