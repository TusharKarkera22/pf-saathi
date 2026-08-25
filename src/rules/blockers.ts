import type { Blocker, BlockerCode, Member } from '../types';

const normalise = (value: string) => value.toUpperCase().replace(/[.\-,]/g, ' ').replace(/\s+/g, ' ').trim();

const copy: Record<BlockerCode, string> = {
  NAME_MISMATCH: 'Your name is written differently in two places.',
  DOB_MISMATCH: 'Your date of birth is different in two places.',
  BANK_UNVERIFIED: 'Your bank account still needs verification.',
  AADHAAR_NOT_LINKED: 'Your Aadhaar still needs to be linked.',
  EXIT_DATE_MISSING: 'Your previous employer needs to update your exit date.',
  DUPLICATE_UAN: 'More than one PF number is linked to your record.',
  EMPLOYER_KYC_UNAPPROVED: 'Your employer needs to approve a record update.',
  SERVICE_UNDER_12_MONTHS: 'You can apply after 12 months of service.',
  PAN_MISSING: 'Link PAN first to avoid a higher tax deduction.',
  UNEMPLOYMENT_PERIOD_NOT_MET: 'You can apply after 12 months without work.',
};

const blocker = (code: BlockerCode, severity: Blocker['severity'], owner: Blocker['owner'], fixAction: Blocker['fixAction'], fields?: Pick<Blocker, 'fieldA' | 'fieldB'>): Blocker => ({
  code, severity, owner, fixAction, humanExplanation: copy[code], ...fields,
});

export function detectBlockers(member: Member, _now: Date): Blocker[] {
  const values = member.identityStrings;
  const items: Blocker[] = [];
  const names = [values.nameOnBank, values.nameOnAadhaar, values.nameOnPan];
  if (names.some(name => normalise(name) !== normalise(values.nameOnEpfo))) {
    items.push(blocker('NAME_MISMATCH', 'BLOCKING', 'MEMBER', 'SELF_CORRECT', {
      fieldA: { label: 'EPFO says', value: values.nameOnEpfo }, fieldB: { label: 'Bank says', value: values.nameOnBank },
    }));
  }
  if (values.dobOnEpfo !== values.dobOnAadhaar) items.push(blocker('DOB_MISMATCH', 'BLOCKING', 'MEMBER', 'SELF_CORRECT'));
  const bank = member.kyc.find(item => item.type === 'BANK');
  if (!bank || bank.status !== 'VERIFIED') items.push(blocker('BANK_UNVERIFIED', 'BLOCKING', 'BANK', 'VERIFY_BANK'));
  const aadhaar = member.kyc.find(item => item.type === 'AADHAAR');
  if (!aadhaar || aadhaar.status !== 'VERIFIED') items.push(blocker('AADHAAR_NOT_LINKED', 'BLOCKING', 'MEMBER', 'SELF_CORRECT'));
  if (member.kyc.some(item => !item.employerApproved)) items.push(blocker('EMPLOYER_KYC_UNAPPROVED', 'BLOCKING', 'EMPLOYER', 'NUDGE_EMPLOYER'));
  if (member.employments.some(job => !job.isCurrent && job.dateOfExit === null)) items.push(blocker('EXIT_DATE_MISSING', 'BLOCKING', 'EMPLOYER', 'NUDGE_EMPLOYER'));
  if (member.uanCount > 1) items.push(blocker('DUPLICATE_UAN', 'BLOCKING', 'EPFO', 'CONSOLIDATE_UAN'));
  if (member.totalServiceMonths < 12) items.push(blocker('SERVICE_UNDER_12_MONTHS', 'BLOCKING', 'MEMBER', 'WAIT'));
  if (!member.panSeeded && member.totalServiceMonths < 60) items.push(blocker('PAN_MISSING', 'WARNING', 'MEMBER', 'SEED_PAN'));
  return items.sort((a, b) => (a.severity === 'BLOCKING' ? 0 : 1) - (b.severity === 'BLOCKING' ? 0 : 1));
}
