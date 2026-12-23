import 'server-only';
import type { LeadInput } from './lead';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Sends the auto-reply and the studio alert. Does nothing until RESEND_API_KEY and MAIL_FROM are set. */
export async function sendLeadMail(lead: LeadInput, studioEmail: string) {
  const key = process.env.RESEND_API_KEY, from = process.env.MAIL_FROM;
  if (!key || !from) return;
  const send = (to: string, subject: string, html: string, reply_to?: string) => fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(8000),
    body: JSON.stringify({ from, to, subject, html, reply_to }),
  });
  const wrap = (b: string) => `<div style="background:#ffffff;color:#3d4f86;border-top:6px solid #2450c9;padding:36px;font:16px/1.6 Arial,sans-serif"><p style="color:#c74e00;letter-spacing:3px;margin:0 0 20px">SQUARE FEET DESIGN STUDIO</p>${b}<p style="color:#56669a;margin-top:28px">Every Sq Ft, A Masterpiece</p></div>`;
  const jobs: Promise<unknown>[] = [];
  if (lead.email) jobs.push(send(lead.email, 'We have your message', wrap(`<p>Hello ${esc(lead.name)},</p><p>Thank you for writing to us. Your message is with the studio and one of us will reply personally.</p>`), studioEmail || undefined));
  if (studioEmail) jobs.push(send(studioEmail, `New ${lead.kind} enquiry from ${lead.name.replace(/[\r\n]/g, ' ')}`, wrap(`<p>${esc(lead.name)}<br>${esc(lead.phone ?? '')}<br>${esc(lead.email ?? '')}</p>${Object.entries(lead.details).map(([k, v]) => `<p><b>${esc(k)}</b><br>${esc(v)}</p>`).join('')}`), lead.email ?? undefined));
  await Promise.allSettled(jobs);
}
