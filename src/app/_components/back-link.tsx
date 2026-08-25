import Link from 'next/link';
import { DirectionalIcon } from './directional-icon';

export function BackLink({ href, label = 'Go back' }: { href: string; label?: string }) {
  return <Link href={href} className="back-link" aria-label={label}><DirectionalIcon direction="back" /></Link>;
}
