import type { Settings } from './types';

export const SITE = {
  name: 'Square Feet Design Studio',
  tagline: 'Every Sq Ft, A Masterpiece',
  url: (process.env.NEXT_PUBLIC_SITE_URL || (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3210')).replace(/\/$/, ''),
};

export const digits = (s: string) => s.replace(/\D/g, '');

/** WhatsApp when a number is set, otherwise the studio's Instagram DM, so the button always works. */
export function chatLink(s: Pick<Settings, 'whatsapp' | 'instagram'>, text = 'Hello Square Feet Design Studio, I would like to talk about my project.') {
  let n = digits(s.whatsapp || '');
  if (n.length === 10) n = '91' + n;
  return n.length >= 11
    ? { href: `https://wa.me/${n}?text=${encodeURIComponent(text)}`, label: 'WhatsApp', whatsapp: true }
    : { href: `https://ig.me/m/${s.instagram}`, label: 'Instagram DM', whatsapp: false };
}
export const igLink = (s: Pick<Settings, 'instagram'>) => `https://www.instagram.com/${s.instagram}/`;
/** Safe JSON-LD: stops editable text from closing the script tag. */
export const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') });
