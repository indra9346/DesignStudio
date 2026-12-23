import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './admin.css';
export const metadata: Metadata = { title: 'Studio panel', robots: { index: false, follow: false } };
export default function L({ children }: { children: ReactNode }) { return children; }
