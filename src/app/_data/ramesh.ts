import type { Member, PaymentTrail } from '@/types';

/**
 * Case A demo persona — "Settled but never credited".
 *
 * Modelled on documented r/EPFO reports from the CITES 2.01 window: a Form 31
 * advance approved in late July 2026 that still shows "Claim Settled" on the
 * portal while nothing has reached the member's bank. The bounce cause here is
 * the stale-IFSC-after-merger case, which is common in India after the public
 * sector bank consolidation and is invisible to the member.
 */
export const ramesh: Member = {
  maskedUan: '1014 •••• 7732',
  displayName: 'Ramesh Sutar',
  preferredLanguage: 'mr',
  mobileVerified: true,
  dateOfBirth: '1985-02-19',
  balance: {
    employeeShare: 214000,
    employerShare: 198000,
    interestAccrued: 31500,
    epsBalance: 52000,
    lastUpdated: '2026-08-27T10:00:00.000Z',
  },
  kyc: [
    { type: 'AADHAAR', status: 'VERIFIED', maskedValue: '••••7745', employerApproved: true, lastUpdated: '2026-06-11' },
    { type: 'PAN', status: 'VERIFIED', maskedValue: '••••S881Q', employerApproved: true, lastUpdated: '2026-06-11' },
    { type: 'BANK', status: 'VERIFIED', maskedValue: '••••9014', employerApproved: true, lastUpdated: '2019-11-04' },
  ],
  employments: [
    {
      employerName: 'Deccan Precision Works',
      memberId: 'M-4417',
      dateOfJoining: '2014-06-02',
      dateOfExit: null,
      isCurrent: true,
      transferStatus: 'COMPLETE',
    },
  ],
  identityStrings: {
    nameOnEpfo: 'RAMESH SUTAR',
    nameOnAadhaar: 'RAMESH SUTAR',
    nameOnBank: 'RAMESH SUTAR',
    nameOnPan: 'RAMESH SUTAR',
    dobOnEpfo: '1985-02-19',
    dobOnAadhaar: '1985-02-19',
  },
  panSeeded: true,
  uanCount: 1,
  totalServiceMonths: 146,
  monthsUnemployed: 0,
};

export const rameshTrail: PaymentTrail = {
  claimId: 'PF-77104',
  form: 'Form 31',
  purpose: 'Medical advance — hospitalisation',
  amount: 184000,
  submittedAt: '2026-07-03',
  approvedAt: '2026-07-21',
  dispatchedAt: '2026-07-22',
  utr: 'UBIN4262031847',
  bouncedAt: '2026-07-23',
  creditedAt: null,
  portalStatus: 'Claim Settled',
  grievanceBlocked: true,
  bankOnRecord: {
    bankName: 'Corporation Bank',
    ifsc: 'CORP0001938',
    maskedAccount: '•••• •••• 9014',
  },
  bankActual: {
    bankName: 'Union Bank of India',
    ifsc: 'UBIN0801938',
    maskedAccount: '•••• •••• 9014',
  },
  mergerNote:
    'Corporation Bank merged into Union Bank of India on 1 April 2020. Old CORP IFSC codes stopped accepting transfers. Your account number did not change — only the branch code did.',
};

/** Fixed clock so the demo reads identically every time it is opened. */
export const DEMO_TODAY = new Date('2026-08-28T09:00:00.000Z');
