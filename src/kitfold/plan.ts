// Which plan and billing period the visitor chose. Kept in the address, so it survives the step from pricing to sign-up.
import { useCallback, useState } from 'react';
import type { Billing, Plan } from './types';

const read = (plans: Plan[]) => {
  const q = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);
  const plan = plans.find((p) => p.id === q.get('plan')) ?? plans.find((p) => p.featured) ?? plans[0]!;
  return { plan: plan.id, billing: (q.get('billing') === 'yearly' ? 'yearly' : 'monthly') as Billing };
};
const write = (plan: string, billing: Billing) => {
  const u = new URL(location.href);
  u.searchParams.set('plan', plan); u.searchParams.set('billing', billing);
  history.replaceState(history.state, '', u);
};
export function usePlan(plans: Plan[]) {
  const [state, set] = useState(() => read(plans));
  const change = useCallback((next: Partial<typeof state>) => set((s) => { const v = { ...s, ...next }; write(v.plan, v.billing); return v; }), []);
  return { ...state, current: plans.find((p) => p.id === state.plan)!, setPlan: (plan: string) => change({ plan }), setBilling: (billing: Billing) => change({ billing }) };
}
export const planHref = (path: string, plan: string, billing: Billing) => `${path}?plan=${encodeURIComponent(plan)}&billing=${billing}`;
export const money = (n: number, currency = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n);
/** What the visitor pays for one month: the yearly price is spread over twelve months. */
export const perMonth = (p: Plan, billing: Billing) => (billing === 'yearly' ? Math.round((p.yearly / 12) * 100) / 100 : p.monthly);
export const priceLine = (p: Plan, billing: Billing, currency = 'USD') => p.monthly === 0 ? 'Free' : billing === 'yearly' ? `${money(p.yearly, currency)} billed once a year` : `${money(p.monthly, currency)} billed every month`;
