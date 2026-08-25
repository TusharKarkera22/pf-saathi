export function computeTds(amount: number, serviceMonths: number, panSeeded: boolean) {
  if (serviceMonths >= 60) return { rate: 0, amount: 0, reason: 'SERVICE_5Y_PLUS' };
  if (amount < 50_000) return { rate: 0, amount: 0, reason: 'BELOW_THRESHOLD' };
  const rate = panSeeded ? 0.1 : 0.34608;
  return { rate, amount: Math.round(amount * rate), reason: panSeeded ? 'PAN_10' : 'NO_PAN_MMR' };
}
