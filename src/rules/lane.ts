import type { Blocker, Claim, Lane, Member, SlaState } from '../types';

const dayMs = 86_400_000;

export function addWorkingDays(date: Date, days: number): Date {
  const result = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  let added = 0;
  while (added < days) {
    result.setUTCDate(result.getUTCDate() + 1);
    if (result.getUTCDay() !== 0 && result.getUTCDay() !== 6) added += 1;
  }
  return result;
}

export function computeEta(submittedAt: Date, lane: Lane): Date {
  if (lane === 'AUTO') return addWorkingDays(submittedAt, 3);
  return new Date(Date.UTC(submittedAt.getFullYear(), submittedAt.getMonth(), submittedAt.getDate() + 20));
}

export function determineLane(member: Member, amount: number, blockers: Blocker[]): Lane {
  const clean = blockers.every(blocker => blocker.severity !== 'BLOCKING');
  const kycOk = member.kyc.every(item => item.status === 'VERIFIED' && item.employerApproved);
  return amount <= 500_000 && clean && kycOk ? 'AUTO' : 'MANUAL';
}

export function slaState(claim: Claim, now: Date): SlaState {
  const elapsed = Math.floor((now.getTime() - new Date(claim.submittedAt).getTime()) / dayMs);
  if (elapsed > 20) return 'BREACHED';
  if (elapsed >= 15) return 'APPROACHING';
  return 'ON_TRACK';
}
