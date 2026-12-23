import Image from 'next/image';
import Link from 'next/link';
import { ViewTransition, type ReactNode } from 'react';
import { Btn } from './Btn';

/** Wraps every page: forward pages arrive from the right, back pages from the left. */
export function Page({ children }: { children: ReactNode }) {
  return <ViewTransition enter={{ 'nav-forward': 'fwd-in', 'nav-back': 'back-in', default: 'soft' }} exit={{ 'nav-forward': 'fwd-out', 'nav-back': 'back-out', default: 'soft' }} default="none"><div className="page">{children}</div></ViewTransition>;
}
/** Section heading on a drawing's dimension line. */
export function Head({ n, title, children, as: T = 'h2' }: { n?: string; title: string; children?: ReactNode; as?: 'h1' | 'h2' }) {
  return <div className="head" data-reveal><div className="dimline" aria-hidden="true">{n && <span>{n}</span>}<i /></div><T>{title}</T>{children && <div className="head-side">{children}</div>}</div>;
}
export function PageHead({ title, children, img, alt = '' }: { title: string; children?: ReactNode; img?: string; alt?: string }) {
  return <section className={`phead ${img ? 'has-img' : ''}`}><div className="beams" aria-hidden="true"><i /><i /><i /><i /></div>{img && <div className="phead-pic"><Image src={img} alt={alt} fill priority sizes="100vw" /></div>}<div className="wrap"><h1><span className="mask"><span>{title}</span></span></h1>{children && <div className="phead-txt">{children}</div>}</div></section>;
}
export function Kinetic() {
  const row = (rev: boolean, out: boolean) => <div className={`kin-row ${rev ? 'rev' : ''} ${out ? 'out' : ''}`}>{[0, 1].map((k) => <span key={k}>{[0, 1, 2].map((j) => <b key={j}><em>Design</em><i /><em>Build</em><i /><em>Educate</em><i /></b>)}</span>)}</div>;
  return <div className="kin"><p className="sr">Design, build, educate</p><div aria-hidden="true">{row(false, false)}{row(true, true)}</div></div>;
}
export function Faq({ items, group }: { items: { q: string; a: string }[]; group: string }) {
  return <div className="faq">{items.map((f) => <details key={f.q} name={group}><summary>{f.q}<i className="plus" aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div>;
}
export function CtaBand({ title = 'Planning your dream home?', text = 'Let’s design every square foot.', href = '/contact', label = 'Start your project' }) {
  return <section className="band"><Image className="band-vid" src="/img/b-stair.webp" alt="" fill sizes="100vw" /><div className="wrap" data-reveal><h2>{title}</h2><p>{text}</p><Btn href={href}>{label}</Btn></div></section>;
}
const inline = (s: string) => s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((p, i) => {
  if (p.startsWith('**') && p.endsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
  const m = /^\[([^\]]+)\]\(((?:https:\/\/|\/)[^)\s]+)\)$/.exec(p); return m ? (m[2][0] === '/' ? <Link key={i} href={m[2]}>{m[1]}</Link> : <a key={i} href={m[2]} rel="noopener">{m[1]}</a>) : p;
});
/** Small, safe formatter for text typed in the studio panel. Never outputs raw HTML. */
export function Prose({ text }: { text: string }) {
  const out: ReactNode[] = []; const blocks = text.replace(/\r/g, '').split(/\n(?=## )|\n{2,}/);
  blocks.forEach((raw, i) => {
    let b = raw.trim(); if (!b) return;
    if (b.startsWith('## ')) { const [h, ...rest] = b.split('\n'); out.push(<h2 key={`h${i}`}>{h.slice(3)}</h2>); b = rest.join('\n').trim(); if (!b) return; }
    if (b.startsWith('|')) { const r = b.split('\n').map((l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())); out.push(<table key={i}><thead><tr>{r[0].map((c, k) => <th key={k} scope="col">{c}</th>)}</tr></thead><tbody>{r.slice(1).map((l, n) => <tr key={n}>{l.map((c, k) => <td key={k}>{inline(c)}</td>)}</tr>)}</tbody></table>); }
    else if (b.startsWith('- ')) out.push(<ul key={i}>{b.split('\n').map((l, k) => <li key={k}>{inline(l.replace(/^- /, ''))}</li>)}</ul>);
    else if (b.startsWith('> ')) out.push(<blockquote key={i}>{inline(b.replace(/^> ?/gm, ''))}</blockquote>);
    else out.push(<p key={i}>{inline(b)}</p>);
  });
  return <div className="prose">{out}</div>;
}
