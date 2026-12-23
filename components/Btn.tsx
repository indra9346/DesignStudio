import Link from 'next/link';
import type { ReactNode } from 'react';

type P = { children: ReactNode; href?: string; kind?: 'gold' | 'line'; type?: 'button' | 'submit'; onClick?: () => void; disabled?: boolean; ext?: boolean; className?: string; track?: string };
/** Buttons fill along a plumb-line diagonal from the side the pointer enters (see Motion). */
export function Btn({ children, href, kind = 'gold', type = 'button', onClick, disabled, ext, className = '', track }: P) {
  const c = `btn btn-${kind} ${className}`;
  const inner = <span className="btn-in">{children}</span>;
  if (href && ext) return <a className={c} href={href} target="_blank" rel="noopener noreferrer" data-magnet data-track={track}>{inner}</a>;
  if (href) return <Link className={c} href={href} data-magnet>{inner}</Link>;
  return <button className={c} type={type} onClick={onClick} disabled={disabled} data-magnet>{inner}</button>;
}
