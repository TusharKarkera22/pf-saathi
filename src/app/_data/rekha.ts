import type { Member } from '@/types';

export const rekha: Member = {
  maskedUan: '1002 •••• 4821', displayName: 'Rekha Pawar', preferredLanguage: 'mr', mobileVerified: true,
  dateOfBirth: '1992-04-12', balance: { employeeShare: 150000, employerShare: 140000, interestAccrued: 20000, epsBalance: 38000, lastUpdated: '2026-08-21T10:00:00.000Z' },
  kyc: [
    { type: 'AADHAAR', status: 'VERIFIED', maskedValue: '••••1001', employerApproved: true, lastUpdated: '2026-08-20' },
    { type: 'PAN', status: 'VERIFIED', maskedValue: '••••P123K', employerApproved: true, lastUpdated: '2026-08-20' },
    { type: 'BANK', status: 'VERIFIED', maskedValue: '••••4321', employerApproved: true, lastUpdated: '2026-08-20' },
  ],
  employments: [{ employerName: 'Sundar Auto Ltd', memberId: 'M-110', dateOfJoining: '2017-08-01', dateOfExit: null, isCurrent: true, transferStatus: 'COMPLETE' }],
  identityStrings: { nameOnEpfo: 'REKHA PAWAR', nameOnAadhaar: 'REKHA PAWAR', nameOnBank: 'REKHA S PAWAR', nameOnPan: 'REKHA PAWAR', dobOnEpfo: '1992-04-12', dobOnAadhaar: '1992-04-12' },
  panSeeded: true, uanCount: 1, totalServiceMonths: 108, monthsUnemployed: 0,
};

/**
 * Case B — a claim stranded in "Under Process" with no explanation.
 *
 * Dated to mirror the documented CITES 2.01 cohort: submitted in the first
 * week of July 2026, last moved mid-July, still unexplained at the end of
 * August. Real r/EPFO reports from this window sat at 35, 42 and 60 days.
 */
export const rekhaClaim = {
  claimId: 'PF-48291',
  form: 'Form 31',
  purpose: 'Education advance',
  amount: 85000,
  submittedAt: '2026-07-31',
  lastMovementAt: '2026-08-05',
  portalStatus: 'Under Process',
  office: 'Pune',
  /** Nothing has been communicated — the defining feature of this failure. */
  deficiencyMemoReceived: false,
};
