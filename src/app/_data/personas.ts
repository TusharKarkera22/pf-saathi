import type { Member } from '@/types';
import { daysSince, penalInterest, STATUTORY_LIMIT_DAYS } from '@/rules/sla';
import { rekha, rekhaClaim } from './rekha';
import { imran, imranRejectedClaim } from './imran';
import { ramesh, rameshTrail } from './ramesh';

export type Persona = 'rekha' | 'ramesh' | 'imran' | 'new';

export function isPersona(value: string | null | undefined): value is Persona {
  return value === 'rekha' || value === 'ramesh' || value === 'imran' || value === 'new';
}

/** A claim as it appears in the member's own list — status in their words, not the portal's. */
export interface ClaimSummary {
  claimId: string;
  form: string;
  purpose: string;
  amount: number;
  submittedAt: string;
  /** Verbatim string the EPFO portal shows. */
  portalStatus: string;
  /** What that actually means for the member. */
  headline: string;
  tone: 'critical' | 'active' | 'done';
  href: string;
}

/**
 * The demonstrator dataset behind each signed-in account. A self-registered
 * member has no PF record linked, and gets an honest empty state rather than
 * somebody else's balance.
 */
export function memberFor(persona: Persona): Member | null {
  if (persona === 'rekha') return rekha;
  if (persona === 'ramesh') return ramesh;
  if (persona === 'imran') return imran;
  return null;
}

/** Fixed clock so the demonstrator reads identically every time. */
const DEMO_TODAY = new Date('2026-08-28T09:00:00.000Z');

export function claimsFor(persona: Persona): ClaimSummary[] {
  const rekhaOverdue = penalInterest(
    rekhaClaim.amount,
    daysSince(rekhaClaim.submittedAt, DEMO_TODAY)
  ).overdueDays;

  if (persona === 'ramesh') {
    return [
      {
        claimId: rameshTrail.claimId,
        form: rameshTrail.form,
        purpose: rameshTrail.purpose,
        amount: rameshTrail.amount,
        submittedAt: rameshTrail.submittedAt,
        portalStatus: rameshTrail.portalStatus,
        headline: 'Money never reached your bank',
        tone: 'critical',
        href: `/claim/${rameshTrail.claimId}`,
      },
    ];
  }

  if (persona === 'rekha') {
    return [
      {
        claimId: rekhaClaim.claimId,
        form: rekhaClaim.form,
        purpose: rekhaClaim.purpose,
        amount: rekhaClaim.amount,
        submittedAt: rekhaClaim.submittedAt,
        portalStatus: rekhaClaim.portalStatus,
        headline: `${rekhaOverdue} days past the legal deadline, with no reason given`,
        tone: 'critical',
        href: `/claim/${rekhaClaim.claimId}/escalate`,
      },
    ];
  }

  if (persona === 'imran') {
    return [
      {
        claimId: imranRejectedClaim.claimId,
        form: imranRejectedClaim.form,
        purpose: imranRejectedClaim.purpose,
        amount: imranRejectedClaim.amount,
        submittedAt: imranRejectedClaim.submittedAt,
        portalStatus: 'Claim Rejected',
        headline: 'Rejected on a rule EPFO itself has withdrawn',
        tone: 'critical',
        href: `/claim/${imranRejectedClaim.claimId}/why`,
      },
    ];
  }

  return [];
}

/** First name only — the greeting should sound like a person, not a record. */
export function firstNameOf(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? '';
}
