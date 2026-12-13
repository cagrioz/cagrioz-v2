// Illustrative fixtures for the interactive portfolio. No remote calls or customer data.
export const spend = [112, 132, 151, 142, 230, 301, 312];
export const previousSpend = [110, 130, 150, 140, 145, 165, 160];
const total = (days: number[]) => days.reduce((sum, value) => sum + value, 0);
export const weeklySpend = total(spend);
export const change = Math.round((weeklySpend / total(previousSpend) - 1) * 100);

// Equal-sized, independent groups with fixed conversion rates. The slider
// varies the sample size only. Values are percentage points, not relative lift.
export const planned = 18_000;
export const rateA = 0.04;
export const rateB = 0.046;
export function readTest(visitors: number) {
    const gap = rateB - rateA;
    const se = Math.sqrt((rateA * (1 - rateA) + rateB * (1 - rateB)) / visitors);
    const low = (gap - 1.96 * se) * 100;
    const high = (gap + 1.96 * se) * 100;
    const state = visitors >= planned ? 'ready' : low > 0 ? 'early' : 'wait';
    return { low, high, difference: gap * 100, state } as const;
}
