import { describe, expect, it } from 'vitest';
import type { Member } from '../../types';
import { eligibleMemberBalance, pfCorpus, ringFencedAmount } from '../money';
import { detectBlockers } from '../blockers';
import { addWorkingDays, computeEta, determineLane, slaState } from '../lane';
import { computeTds } from '../tds';

const rekha: Member = {
  maskedUan: '1002 •••• 4821', displayName: 'Rekha Pawar', preferredLanguage: 'mr', mobileVerified: true,
  dateOfBirth: '1992-04-12', balance: { employeeShare: 150_000, employerShare: 140_000, interestAccrued: 20_000, epsBalance: 38_000, lastUpdated: '2026-08-21T10:00:00.000Z' },
  kyc: [
    { type: 'AADHAAR', status: 'VERIFIED', maskedValue: '••••1001', employerApproved: true, lastUpdated: '2026-08-20' },
    { type: 'PAN', status: 'VERIFIED', maskedValue: '••••P123K', employerApproved: true, lastUpdated: '2026-08-20' },
    { type: 'BANK', status: 'VERIFIED', maskedValue: '••••4321', employerApproved: true, lastUpdated: '2026-08-20' },
  ],
  employments: [{ employerName: 'Sundar Auto Ltd', memberId: 'M-110', dateOfJoining: '2017-08-01', dateOfExit: null, isCurrent: true, transferStatus: 'COMPLETE' }],
  identityStrings: { nameOnEpfo: 'REKHA PAWAR', nameOnAadhaar: 'REKHA PAWAR', nameOnBank: 'REKHA S PAWAR', nameOnPan: 'REKHA PAWAR', dobOnEpfo: '1992-04-12', dobOnAadhaar: '1992-04-12' },
  panSeeded: true, uanCount: 1, totalServiceMonths: 108, monthsUnemployed: 0,
};

const cleanMember = (): Member => ({ ...rekha, identityStrings: { ...rekha.identityStrings, nameOnBank: 'REKHA PAWAR' }, employments: [{ ...rekha.employments[0] }] });

describe('money rules', () => {
  it('computes Rekha’s ₹3,10,000 PF corpus', () => expect(pfCorpus(rekha.balance)).toBe(310_000));
  it('excludes EPS from the PF corpus', () => expect(pfCorpus({ ...rekha.balance, epsBalance: 999_999 })).toBe(310_000));
  it('keeps ₹77,500 ring-fenced during service', () => expect(ringFencedAmount(rekha.balance, false)).toBe(77_500));
  it('keeps nothing ring-fenced for final settlement', () => expect(ringFencedAmount(rekha.balance, true)).toBe(0));
  it('makes ₹2,32,500 eligible for Rekha', () => expect(eligibleMemberBalance(rekha.balance)).toBe(232_500));
  it('uses the whole corpus for final settlement', () => expect(eligibleMemberBalance(rekha.balance, true)).toBe(310_000));
});

describe('blocker rules', () => {
  const blockers = (member = rekha) => detectBlockers(member, new Date('2026-08-21'));
  it('detects Rekha’s bank-name mismatch', () => expect(blockers().map(b => b.code)).toContain('NAME_MISMATCH'));
  it('does not treat letter case as a mismatch', () => expect(blockers({ ...cleanMember(), identityStrings: { ...cleanMember().identityStrings, nameOnBank: 'rekha pawar' } }).map(b => b.code)).not.toContain('NAME_MISMATCH'));
  it('detects an abbreviated name as a mismatch', () => expect(blockers({ ...cleanMember(), identityStrings: { ...cleanMember().identityStrings, nameOnBank: 'R. Pawar' } }).map(b => b.code)).toContain('NAME_MISMATCH'));
  it('detects a DOB mismatch', () => expect(blockers({ ...cleanMember(), identityStrings: { ...cleanMember().identityStrings, dobOnAadhaar: '1992-04-13' } }).map(b => b.code)).toContain('DOB_MISMATCH'));
  it('detects an unverified bank', () => expect(blockers({ ...cleanMember(), kyc: cleanMember().kyc.map(k => k.type === 'BANK' ? { ...k, status: 'PENDING' } : k) }).map(b => b.code)).toContain('BANK_UNVERIFIED'));
  it('detects Aadhaar that is not linked', () => expect(blockers({ ...cleanMember(), kyc: cleanMember().kyc.map(k => k.type === 'AADHAAR' ? { ...k, status: 'NOT_SEEDED' } : k) }).map(b => b.code)).toContain('AADHAAR_NOT_LINKED'));
  it('assigns unapproved KYC to the employer', () => expect(blockers({ ...cleanMember(), kyc: cleanMember().kyc.map(k => ({ ...k, employerApproved: false })) }).find(b => b.code === 'EMPLOYER_KYC_UNAPPROVED')?.owner).toBe('EMPLOYER'));
  it('detects a missing former-employer exit date', () => expect(blockers({ ...cleanMember(), employments: [{ ...rekha.employments[0], isCurrent: false, dateOfExit: null }] }).map(b => b.code)).toContain('EXIT_DATE_MISSING'));
  it('detects duplicate PF numbers', () => expect(blockers({ ...cleanMember(), uanCount: 2 }).map(b => b.code)).toContain('DUPLICATE_UAN'));
  it('detects service under 12 months', () => expect(blockers({ ...cleanMember(), totalServiceMonths: 11 }).map(b => b.code)).toContain('SERVICE_UNDER_12_MONTHS'));
  it('warns to add PAN below five years of service', () => expect(blockers({ ...cleanMember(), panSeeded: false, totalServiceMonths: 36 }).find(b => b.code === 'PAN_MISSING')?.severity).toBe('WARNING'));
  it('sorts blocking blockers before warnings', () => { const result = blockers({ ...cleanMember(), panSeeded: false, totalServiceMonths: 11 }); expect(result[0].severity).toBe('BLOCKING'); expect(result.at(-1)?.severity).toBe('WARNING'); });
});

describe('lane, ETA, and SLA rules', () => {
  it('makes a blocked ₹1,000 claim manual', () => expect(determineLane(rekha, 1_000, detectBlockers(rekha, new Date()))).toBe('MANUAL'));
  it('makes ₹5,00,001 manual with clean records', () => expect(determineLane(cleanMember(), 500_001, [])).toBe('MANUAL'));
  it('makes ₹5,00,000 automatic with clean records', () => expect(determineLane(cleanMember(), 500_000, [])).toBe('AUTO'));
  it('skips Saturday and Sunday for a three-working-day ETA', () => expect(addWorkingDays(new Date('2026-08-21T00:00:00'), 3).toISOString().slice(0, 10)).toBe('2026-08-26'));
  it('uses a three-working-day auto ETA', () => expect(computeEta(new Date('2026-08-21T00:00:00'), 'AUTO').toISOString().slice(0, 10)).toBe('2026-08-26'));
  it('uses a 20-calendar-day manual ETA', () => expect(computeEta(new Date('2026-08-21T00:00:00'), 'MANUAL').toISOString().slice(0, 10)).toBe('2026-09-10'));
  const claim = { claimId: 'PF-1', submittedAt: '2026-08-01T00:00:00.000Z', elapsedDays: 0 };
  it.each([['2026-08-15', 'ON_TRACK'], ['2026-08-16', 'APPROACHING'], ['2026-08-21', 'APPROACHING'], ['2026-08-22', 'BREACHED']] as const)('has SLA state %s on %s', (date, state) => expect(slaState(claim, new Date(`${date}T00:00:00.000Z`))).toBe(state));
});

describe('TDS rules', () => {
  it('does not deduct TDS after five years', () => expect(computeTds(90_000, 61, false).amount).toBe(0));
  it('does not deduct TDS below ₹50,000', () => expect(computeTds(49_999, 24, false).amount).toBe(0));
  it('uses 34.608% without PAN', () => expect(computeTds(90_000, 24, false)).toMatchObject({ rate: 0.34608, amount: 31_147 }));
  it('uses 10% with PAN', () => expect(computeTds(90_000, 24, true)).toMatchObject({ rate: 0.1, amount: 9_000 }));
});
