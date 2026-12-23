import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import type { ReactNode } from 'react';
import { SITE } from '@/lib/site';
import './globals.css';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--serif', display: 'swap' });
const sans = Manrope({ subsets: ['latin'], variable: '--sans', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Square Feet Design Studio | Architecture and interiors in Bengaluru', template: '%s | Square Feet Design Studio' },
  description: 'Architecture, home elevations, interior design, construction and design courses by a women-led studio in Bengaluru. Every Sq Ft, A Masterpiece.',
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_IN' }, twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

export default function Root({ children }: { children: ReactNode }) {
  return <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning><body>
    <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{if(!sessionStorage.sqft){document.documentElement.classList.add('first');sessionStorage.sqft=1}}catch(e){}" }} />
    {children}</body></html>;
}
