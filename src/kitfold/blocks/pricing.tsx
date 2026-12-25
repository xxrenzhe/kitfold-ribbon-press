import { money, perMonth, planHref, priceLine, usePlan } from '../plan';
import type { PricingProps } from '../types';
import { Button } from '../ui/link';
import { Segmented } from '../ui/segmented';
import { Slider } from '../ui/slider';

export function Pricing({ title, body, plans, signupPath, currency = 'USD', yearlyNote, volume, note }: PricingProps) {
  const { plan, billing, setPlan, setBilling } = usePlan(plans);
  const sized = plans.filter((p) => p.amount !== undefined);
  const at = Math.max(0, sized.findIndex((p) => p.id === plan));
  return (
    <section className="kf-section kf-pricing" id="plans">
      <div className="kf-wrap">
        {title ? <div className="kf-section-head"><h2>{title}</h2>{body ? <p>{body}</p> : null}</div> : null}
        <div className="kf-pricing-bar">
          <Segmented label="Billing period" value={billing} onChange={setBilling} options={[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly', note: yearlyNote }]} />
        </div>
        {volume && sized.length > 1 ? <div className="kf-volume"><p>{volume.label}<output>{sized[at]!.amount!.toLocaleString('en-US')} {volume.unit}</output></p><Slider label={volume.label} stops={sized.map((p) => p.amount!.toLocaleString('en-US'))} value={at} onChange={(i) => setPlan(sized[i]!.id)} /></div> : null}
        <ul className="kf-plans" data-count={plans.length}>
          {plans.map((p) => (
            <li key={p.id} className="kf-plan" data-on={(volume ? p.id === plan : p.featured) || undefined}>
              <h3>{p.name}</h3><p className="kf-plan-for">{p.forWhom}</p>
              <p className="kf-price"><b>{money(perMonth(p, billing), currency)}</b><span>a month</span></p>
              <p className="kf-price-line">{priceLine(p, billing, currency)}</p>
              {p.limit ? <p className="kf-plan-limit">{p.limit}</p> : null}
              <ul className="kf-points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <Button kind={(volume ? p.id === plan : p.featured) ? 'primary' : 'secondary'} size="wide" href={planHref(signupPath, p.id, billing)}>{p.cta ?? `Choose ${p.name}`}</Button>
            </li>
          ))}
        </ul>
        {note ? <p className="kf-pricing-note">{note}</p> : null}
      </div>
    </section>
  );
}
