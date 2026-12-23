'use client';
import { useState } from 'react';
export function Share({ url, title }: { url: string; title: string }) {
  const [ok, setOk] = useState(false); const u = encodeURIComponent(url), t = encodeURIComponent(title);
  return <div className="share"><span>Share this</span><a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer">WhatsApp</a><a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer">Facebook</a><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
    <button type="button" className={ok ? 'ok' : ''} onClick={() => navigator.clipboard?.writeText(url).then(() => { setOk(true); setTimeout(() => setOk(false), 1800); }, () => {})}><span className="swap"><span>Copy link</span><span aria-live="polite">{ok ? 'Copied' : ''}</span></span></button></div>;
}
export function PrintBtn() { return <button type="button" className="btn btn-gold no-print" onClick={() => print()}><span className="btn-in">Print or save as PDF</span></button>; }
