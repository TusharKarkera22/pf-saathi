import type { BounceCause, PaymentLegState, PaymentTrail } from '@/types';

/** Statutory outer limit for settlement under the EPF Scheme, 2026 (in force 29 Jun 2026). */
export const STATUTORY_LIMIT_DAYS = 20;
/** Penal interest payable to the member beyond the outer limit, per the 2026 schemes. */
export const PENAL_RATE = 0.12;
/** Beyond this, a missing credit is no longer plausibly bank transit. */
export const TRANSIT_GRACE_DAYS = 3;

export function daysBetween(from: string, to: Date): number {
  const start = new Date(from).getTime();
  return Math.max(0, Math.floor((to.getTime() - start) / 86_400_000));
}

export interface Leg {
  key: 'APPROVED' | 'DISPATCHED' | 'CREDITED';
  actor: string;
  title: string;
  detail: string;
  state: PaymentLegState;
  at: string | null;
}

/**
 * Splits the single "Settled" status into the three events that actually happen.
 * The member only ever sees the first one, which is the whole problem.
 */
export function paymentLegs(trail: PaymentTrail): Leg[] {
  const bounced = Boolean(trail.bouncedAt);
  const credited = Boolean(trail.creditedAt);

  return [
    {
      key: 'APPROVED',
      actor: 'EPFO',
      title: 'Claim approved',
      detail: 'Your money was released from your PF account.',
      state: trail.approvedAt ? 'DONE' : 'PENDING',
      at: trail.approvedAt,
    },
    {
      key: 'DISPATCHED',
      actor: 'EPFO → Bank',
      title: 'Payment sent to your bank',
      detail: trail.utr
        ? 'A bank reference number (UTR) was generated for this transfer.'
        : 'No transfer reference has been generated yet.',
      state: trail.dispatchedAt ? 'DONE' : trail.approvedAt ? 'CURRENT' : 'PENDING',
      at: trail.dispatchedAt,
    },
    {
      key: 'CREDITED',
      actor: 'Your bank',
      title: credited ? 'Money credited' : bounced ? 'Your bank refused the credit' : 'Money credited',
      detail: credited
        ? 'The amount reached your account.'
        : bounced
        ? 'The transfer was returned to EPFO. It has been sitting there since.'
        : 'Waiting for your bank to credit the amount.',
      state: credited ? 'DONE' : bounced ? 'FAILED' : 'CURRENT',
      at: trail.creditedAt ?? trail.bouncedAt,
    },
  ];
}

export type TrailVerdict = 'CREDITED' | 'IN_TRANSIT' | 'LIKELY_BOUNCE' | 'CONFIRMED_BOUNCE';

/**
 * Under three working days a missing credit is ordinary transit. Past that it is
 * far more likely a failed credit — and EPFO does not retry those automatically.
 */
export function trailVerdict(trail: PaymentTrail, now: Date): TrailVerdict {
  if (trail.creditedAt) return 'CREDITED';
  if (trail.bouncedAt) return 'CONFIRMED_BOUNCE';
  if (!trail.approvedAt) return 'IN_TRANSIT';
  return daysBetween(trail.approvedAt, now) > TRANSIT_GRACE_DAYS ? 'LIKELY_BOUNCE' : 'IN_TRANSIT';
}

export interface CauseCard {
  cause: BounceCause;
  title: string;
  because: string;
  matched: boolean;
}

/**
 * Ranks the documented reasons a credit fails, putting any the member's own
 * record actually matches at the top so they are not asked to guess.
 */
export function rankedCauses(trail: PaymentTrail): CauseCard[] {
  const stale = Boolean(trail.bankActual && trail.bankActual.ifsc !== trail.bankOnRecord.ifsc);

  const cards: CauseCard[] = [
    {
      cause: 'IFSC_STALE_AFTER_MERGER',
      title: 'Your bank merged and the IFSC code changed',
      because: stale
        ? `EPFO still holds ${trail.bankOnRecord.ifsc}. That code stopped working when ${trail.bankOnRecord.bankName} merged into ${trail.bankActual?.bankName}.`
        : 'Several public sector banks merged recently. Old IFSC codes stopped working, but EPFO records were not updated.',
      matched: stale,
    },
    {
      cause: 'ACCOUNT_CLOSED',
      title: 'The account on record is closed',
      because: 'A closed or frozen account cannot accept a credit, so the bank returns it.',
      matched: false,
    },
    {
      cause: 'NAME_MISMATCH_AT_BANK',
      title: 'The name did not match closely enough',
      because: 'Receiving banks reject a credit when the payee name differs from the account name.',
      matched: false,
    },
    {
      cause: 'ACCOUNT_DORMANT',
      title: 'The account is dormant',
      because: 'Accounts with no activity for two years stop accepting credits until reactivated.',
      matched: false,
    },
  ];

  return cards.sort((a, b) => Number(b.matched) - Number(a.matched));
}

/**
 * What the member is owed for delay beyond the statutory limit.
 * The right exists under the 2026 schemes; no member has reportedly been paid it.
 */
export function penalInterest(trail: PaymentTrail, now: Date) {
  const elapsed = daysBetween(trail.submittedAt, now);
  const overdueDays = Math.max(0, elapsed - STATUTORY_LIMIT_DAYS);
  const amount = (trail.amount * PENAL_RATE * overdueDays) / 365;
  return { elapsed, overdueDays, amount: Math.round(amount) };
}

/** Where the member should go, given that the portal may refuse a grievance. */
export function nextLever(trail: PaymentTrail, now: Date) {
  const verdict = trailVerdict(trail, now);
  if (verdict === 'CREDITED') return 'NONE' as const;
  if (verdict === 'IN_TRANSIT') return 'WAIT' as const;
  return trail.grievanceBlocked ? ('RO_EMAIL_THEN_RTI' as const) : ('GRIEVANCE' as const);
}
