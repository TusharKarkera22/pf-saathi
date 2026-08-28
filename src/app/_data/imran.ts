import type { Member } from '@/types';

/**
 * Case C demo persona — a transfer claim rejected on service overlap.
 *
 * Overlap rejections land on job switchers: when one employer records the last
 * working day and the next records the joining day, a single day of apparent
 * overlap is enough for a Regional Office to reject the transfer. EPFO's own
 * head office told them to stop doing this on 20 May 2025.
 */
export const imran: Member = {
  maskedUan: '1019 •••• 3355',
  displayName: 'Imran Shaikh',
  preferredLanguage: 'en',
  mobileVerified: true,
  dateOfBirth: '1991-11-08',
  balance: {
    employeeShare: 96000,
    employerShare: 88000,
    interestAccrued: 14500,
    epsBalance: 27000,
    lastUpdated: '2026-08-26T10:00:00.000Z',
  },
  kyc: [
    { type: 'AADHAAR', status: 'VERIFIED', maskedValue: '••••3392', employerApproved: true, lastUpdated: '2026-05-19' },
    { type: 'PAN', status: 'VERIFIED', maskedValue: '••••Q447M', employerApproved: true, lastUpdated: '2026-05-19' },
    { type: 'BANK', status: 'VERIFIED', maskedValue: '••••6620', employerApproved: true, lastUpdated: '2026-05-19' },
  ],
  employments: [
    {
      employerName: 'Nashik Components Pvt Ltd',
      memberId: 'M-2288',
      dateOfJoining: '2019-02-11',
      // Last working day recorded by the old employer.
      dateOfExit: '2025-09-30',
      isCurrent: false,
      transferStatus: 'PENDING',
    },
    {
      employerName: 'Pune Autotech Systems',
      memberId: 'M-7741',
      // Joined the day the previous record still shows as employed — a one-day overlap.
      dateOfJoining: '2025-09-30',
      dateOfExit: null,
      isCurrent: true,
      transferStatus: 'PENDING',
    },
  ],
  identityStrings: {
    nameOnEpfo: 'IMRAN SHAIKH',
    nameOnAadhaar: 'IMRAN SHAIKH',
    nameOnBank: 'IMRAN SHAIKH',
    nameOnPan: 'IMRAN SHAIKH',
    dobOnEpfo: '1991-11-08',
    dobOnAadhaar: '1991-11-08',
  },
  panSeeded: true,
  uanCount: 1,
  totalServiceMonths: 90,
  monthsUnemployed: 0,
};

/**
 * The rejected transfer. The status sequence mirrors a documented report:
 * weeks in "Under Processing", then back to "Claim Submitted at Portal",
 * then rejected — with the remark printed in EPFO's internal shorthand.
 */
export const imranRejectedClaim = {
  claimId: 'PF-52310',
  form: 'Form 13',
  purpose: 'Transfer from previous employer',
  amount: 142000,
  submittedAt: '2026-07-06',
  rejectedAt: '2026-08-26',
  office: 'Pune',
  /** Exactly as the portal prints it. Set to '' to exercise the no-reason path. */
  remark: 'Member having multiple PF A/C and service is overlapping submit clarification',
  history: [
    { status: 'Claim Submitted at Portal', at: '2026-07-06' },
    { status: 'Under Processing', at: '2026-07-12' },
    { status: 'Claim Submitted at Portal', at: '2026-08-24' },
    { status: 'Claim Rejected', at: '2026-08-26' },
  ],
  /** The overlap EPFO objected to, for showing the member what it actually is. */
  overlap: {
    previousEmployer: 'Nashik Components Pvt Ltd',
    lastWorkingDay: '2025-09-30',
    nextEmployer: 'Pune Autotech Systems',
    joiningDay: '2025-09-30',
    days: 1,
  },
};
