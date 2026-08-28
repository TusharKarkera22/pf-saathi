import { describe, expect, it } from 'vitest';
import type { PaymentTrail } from '../../types';
import { paymentLegs, penalInterest, rankedCauses, trailVerdict, nextLever } from '../payment';

const bounced: PaymentTrail = {
  claimId: 'PF-77104',
  form: 'Form 31',
  purpose: 'Medical advance',
  amount: 184_000,
  submittedAt: '2026-07-03',
  approvedAt: '2026-07-21',
  dispatchedAt: '2026-07-22',
  utr: 'UBIN4262031847',
  bouncedAt: '2026-07-23',
  creditedAt: null,
  portalStatus: 'Claim Settled',
  grievanceBlocked: true,
  bankOnRecord: { bankName: 'Corporation Bank', ifsc: 'CORP0001938', maskedAccount: '••••9014' },
  bankActual: { bankName: 'Union Bank of India', ifsc: 'UBIN0801938', maskedAccount: '••••9014' },
  mergerNote: 'merged 2020',
};

const now = new Date('2026-08-28T09:00:00.000Z');

describe('payment trail', () => {
  it('marks the credit leg failed while the portal still reads Settled', () => {
    const legs = paymentLegs(bounced);
    expect(legs.map(l => l.state)).toEqual(['DONE', 'DONE', 'FAILED']);
    // The whole problem in one assertion: EPFO's own status contradicts the last leg.
    expect(bounced.portalStatus).toBe('Claim Settled');
  });

  it('calls a confirmed bounce, and a fresh claim mere transit', () => {
    expect(trailVerdict(bounced, now)).toBe('CONFIRMED_BOUNCE');
    const fresh = { ...bounced, bouncedAt: null, approvedAt: '2026-08-27' };
    expect(trailVerdict(fresh, now)).toBe('IN_TRANSIT');
    const stale = { ...bounced, bouncedAt: null, approvedAt: '2026-08-01' };
    expect(trailVerdict(stale, now)).toBe('LIKELY_BOUNCE');
  });

  it('floats the cause the member’s own record actually matches to the top', () => {
    const causes = rankedCauses(bounced);
    expect(causes[0].cause).toBe('IFSC_STALE_AFTER_MERGER');
    expect(causes[0].matched).toBe(true);
    expect(causes.slice(1).every(c => !c.matched)).toBe(true);
  });

  it('computes penal interest only for days beyond the 20-day limit', () => {
    const { elapsed, overdueDays, amount } = penalInterest(bounced, now);
    expect(elapsed).toBe(56);
    expect(overdueDays).toBe(36);
    // 184000 * 12% * 36/365
    expect(amount).toBe(2178);

    const within = penalInterest({ ...bounced, submittedAt: '2026-08-20' }, now);
    expect(within.overdueDays).toBe(0);
    expect(within.amount).toBe(0);
  });

  it('routes around the grievance door when the portal has closed it', () => {
    expect(nextLever(bounced, now)).toBe('RO_EMAIL_THEN_RTI');
    expect(nextLever({ ...bounced, grievanceBlocked: false }, now)).toBe('GRIEVANCE');
    expect(nextLever({ ...bounced, creditedAt: '2026-08-01' }, now)).toBe('NONE');
  });
});
