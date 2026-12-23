import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
export const size = { width: 1200, height: 630 }; export const contentType = 'image/png'; export const alt = 'Square Feet Design Studio. Every Sq Ft, A Masterpiece';
export default async function OG() {
  const [pic, icon] = await Promise.all([readFile(join(process.cwd(), 'public/og-base.jpg')), readFile(join(process.cwd(), 'app/icon.svg'))]);
  return new ImageResponse(<div style={{ display: 'flex', width: '100%', height: '100%', background: '#ffffff', position: 'relative' }}>
    <img src={`data:image/jpeg;base64,${pic.toString('base64')}`} width={1200} height={630} style={{ position: 'absolute' }} alt="" />
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 64, width: '100%', height: '100%', backgroundImage: 'linear-gradient(0deg, rgba(255,255,255,1) 26%, rgba(255,255,255,.0) 62%)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}><img src={`data:image/svg+xml;base64,${icon.toString('base64')}`} width={84} height={84} alt="" /><span style={{ fontSize: 30, letterSpacing: 6, color: '#c74e00' }}>SQUARE FEET DESIGN STUDIO</span></div>
      <span style={{ fontSize: 76, color: '#1d3a8f', marginTop: 20 }}>Every Sq Ft, A Masterpiece</span></div></div>, size);
}
