import { useRef, useState, type FormEvent } from 'react';
import { money, perMonth, priceLine, usePlan } from '../plan';
import type { SignupProps } from '../types';
import { Button } from '../ui/link';
import { Field } from '../ui/field';
import { Segmented } from '../ui/segmented';

type Values = { name: string; email: string; password: string };
const check = (v: Values) => ({
  name: v.name.trim() ? '' : 'Enter your name.',
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()) ? '' : v.email.trim() ? 'This does not look like an email address. Example: ana@example.com' : 'Enter your work email.',
  password: v.password.length >= 8 ? '' : v.password ? `Use at least 8 characters. You have ${v.password.length}.` : 'Choose a password with at least 8 characters.',
});
/** The sign-up form with the plan that was chosen on the pricing page. Errors show after the first try and go away while typing. */
export function Signup({ title, body, plans, currency = 'USD', yearlyNote, button = 'Create account', points, confirm, onSubmit }: SignupProps) {
  const { plan, billing, current, setPlan, setBilling } = usePlan(plans);
  const [v, setV] = useState<Values>({ name: '', email: '', password: '' });
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<'edit' | 'busy' | 'done'>('edit');
  const [failed, setFailed] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const err = tried ? check(v) : { name: '', email: '', password: '' };
  const field = (k: keyof Values) => ({ name: k, value: v[k], error: err[k], onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }) });
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setTried(true); setFailed('');
    const bad = (Object.entries(check(v)) as [keyof Values, string][]).find(([, m]) => m);
    if (bad) { form.current?.querySelector<HTMLInputElement>(`input[name="${bad[0]}"]`)?.focus(); return; }
    setState('busy');
    try { await onSubmit?.({ ...v, plan, billing }); setState('done'); } catch { setState('edit'); setFailed('That did not work. Your entries are still here. Try again.'); }
  };
  const fill = (s: string) => s.replaceAll('{name}', v.name.trim()).replaceAll('{email}', v.email.trim()).replaceAll('{plan}', current.name);
  return (
    <section className="kf-section kf-signup">
      <div className="kf-wrap kf-signup-row">
        <div className="kf-signup-text"><h1>{title}</h1>{body ? <p className="kf-lead">{body}</p> : null}{points ? <ul className="kf-points">{points.map((p) => <li key={p}>{p}</li>)}</ul> : null}</div>
        {state === 'done' ? <div className="kf-card kf-signup-done" role="status" tabIndex={-1} ref={(n) => n?.focus()}><svg className="kf-yes" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M7 17l6 6 12-14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg><h2>{fill(confirm.title)}</h2><p>{fill(confirm.body)}</p></div> : (
          <form ref={form} className="kf-card kf-signup-form" noValidate onSubmit={submit}>
            <fieldset><legend>Your plan</legend>
              <Segmented label="Billing period" value={billing} onChange={setBilling} options={[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly', note: yearlyNote }]} />
              <Segmented look="cards" label="Plan" value={plan} onChange={setPlan} options={plans.map((p) => ({ value: p.id, label: p.name, note: `${money(perMonth(p, billing), currency)} a month` }))} />
              <p className="kf-signup-price" aria-live="polite"><b>{current.name}</b>{priceLine(current, billing, currency)}</p>
            </fieldset>
            <Field label="Name" autoComplete="name" {...field('name')} />
            <Field label="Work email" type="email" autoComplete="email" inputMode="email" {...field('email')} />
            <Field label="Password" type="password" autoComplete="new-password" help="At least 8 characters." {...field('password')} />
            {failed ? <p className="kf-error" role="alert">{failed}</p> : null}
            <Button type="submit" size="wide" disabled={state === 'busy'}>{state === 'busy' ? 'One moment…' : button}</Button>
          </form>)}
      </div>
    </section>
  );
}
