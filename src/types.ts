export interface Balance {
  employeeShare: number;
  employerShare: number;
  interestAccrued: number;
  epsBalance: number;
  lastUpdated: string;
}

export interface KycRecord {
  type: 'AADHAAR' | 'PAN' | 'BANK';
  status: 'VERIFIED' | 'PENDING' | 'REJECTED' | 'NOT_SEEDED';
  maskedValue: string;
  employerApproved: boolean;
  lastUpdated: string;
}

export interface Employment {
  employerName: string;
  memberId: string;
  dateOfJoining: string;
  dateOfExit: string | null;
  isCurrent: boolean;
  transferStatus: 'COMPLETE' | 'PENDING' | 'NOT_REQUIRED';
}

export interface IdentityStrings {
  nameOnEpfo: string;
  nameOnAadhaar: string;
  nameOnBank: string;
  nameOnPan: string;
  dobOnEpfo: string;
  dobOnAadhaar: string;
}

export interface Member {
  maskedUan: string;
  displayName: string;
  preferredLanguage: 'en' | 'hi' | 'mr';
  mobileVerified: boolean;
  dateOfBirth: string;
  balance: Balance;
  kyc: KycRecord[];
  employments: Employment[];
  identityStrings: IdentityStrings;
  panSeeded: boolean;
  uanCount: number;
  totalServiceMonths: number;
  monthsUnemployed: number;
}

export type ClaimStatus = 'DRAFT' | 'SUBMITTED' | 'VALIDATING' | 'VALIDATED' | 'UNDER_REVIEW' | 'APPROVED' | 'PAYMENT_INITIATED' | 'CREDITED' | 'REJECTED' | 'SLA_BREACH' | 'ESCALATED';
export type PurposeCategory = 'ESSENTIAL_NEEDS' | 'HOUSING_NEEDS' | 'SPECIAL_CIRCUMSTANCES';
export type EssentialSubPurpose = 'ILLNESS' | 'EDUCATION' | 'MARRIAGE';
export type Lane = 'AUTO' | 'MANUAL';
export type SlaState = 'ON_TRACK' | 'APPROACHING' | 'BREACHED';

export type BlockerCode = 'NAME_MISMATCH' | 'DOB_MISMATCH' | 'BANK_UNVERIFIED' | 'AADHAAR_NOT_LINKED' | 'EXIT_DATE_MISSING' | 'DUPLICATE_UAN' | 'EMPLOYER_KYC_UNAPPROVED' | 'SERVICE_UNDER_12_MONTHS' | 'PAN_MISSING' | 'UNEMPLOYMENT_PERIOD_NOT_MET';

export interface Blocker {
  code: BlockerCode;
  severity: 'BLOCKING' | 'WARNING' | 'INFO';
  owner: 'MEMBER' | 'EMPLOYER' | 'BANK' | 'EPFO';
  fieldA?: { label: string; value: string };
  fieldB?: { label: string; value: string };
  fixAction: 'SELF_CORRECT' | 'NUDGE_EMPLOYER' | 'VERIFY_BANK' | 'SEED_PAN' | 'CONSOLIDATE_UAN' | 'WAIT' | 'NONE';
  humanExplanation: string;
}

export interface Claim {
  claimId: string;
  submittedAt: string;
  elapsedDays: number;
}
