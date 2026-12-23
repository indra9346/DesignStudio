'use client';
import Script from 'next/script';
import { useEffect, useState } from 'react';

/** Loads GA4 and Meta Pixel only after the visitor agrees, and only when the studio has set the IDs. */
export function Analytics({ ga, pixel }: { ga: string; pixel: string }) {
  const g = /^G-[A-Z0-9]+$/i.test(ga) ? ga : '', p = /^\d{6,20}$/.test(pixel) ? pixel : '';
  const [ok, setOk] = useState<string | null>('wait');
  useEffect(() => { try { setOk(localStorage.getItem('sqft-consent')); } catch { setOk('no'); } }, []);
  if (!g && !p) return null;
  const set = (v: string) => { try { localStorage.setItem('sqft-consent', v); } catch {} setOk(v); };
  return <>
    {ok === null && <div className="consent" role="region" aria-label="Cookies"><p>May we use analytics cookies to see which pages help visitors? <a href="/privacy">Privacy</a></p><div><button type="button" onClick={() => set('no')}>No thanks</button><button type="button" onClick={() => set('yes')}>Allow</button></div></div>}
    {ok === 'yes' && g && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${g}`} strategy="lazyOnload" /><Script id="ga4" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${g}');`}</Script></>}
    {ok === 'yes' && p && <Script id="pixel" strategy="lazyOnload">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${p}');fbq('track','PageView');`}</Script>}
  </>;
}
