import type { Balance } from '../types';

export function pfCorpus(balance: Balance): number {
  return balance.employeeShare + balance.employerShare + balance.interestAccrued;
}

export function ringFencedAmount(balance: Balance, isFinalSettlement: boolean): number {
  return isFinalSettlement ? 0 : Math.round(pfCorpus(balance) * 0.25);
}

export function eligibleMemberBalance(balance: Balance, isFinalSettlement = false): number {
  return pfCorpus(balance) - ringFencedAmount(balance, isFinalSettlement);
}
