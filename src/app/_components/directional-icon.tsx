import { ChevronLeft, ChevronRight } from 'lucide-react';

export function DirectionalIcon({ direction = 'forward' }: { direction?: 'back' | 'forward' }) {
  const Icon = direction === 'back' ? ChevronLeft : ChevronRight;
  return <Icon className={`directional-icon directional-icon--${direction}`} aria-hidden="true" />;
}
