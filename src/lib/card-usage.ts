export function getUsagePercent(usedCents: number, limitCents: number): number {
  if (limitCents <= 0) return usedCents > 0 ? 100 : 0;
  return (usedCents / limitCents) * 100;
}
