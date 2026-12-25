import type { ReactNode } from 'react';
import type { HeroProps } from '../types';
import { Button } from '../ui/link';
import { ProductWindow } from './product-window';

/** The opening of a page. Styles pass their own art; everybody else uses the Hero of the style. */
export function HeroBase({ size = 'home', eyebrow, title, body, primary, secondary, facts, window, picture, art }: HeroProps & { art?: ReactNode }) {
  return (
    <section className={`kf-hero kf-hero-${picture ? 'picture' : size}`} data-window={window ? '' : undefined}>
      {size === 'home' && art && !picture ? <div className="kf-hero-art" aria-hidden="true">{art}</div> : null}
      <div className="kf-wrap kf-hero-row">
        <div className="kf-hero-text">
          {eyebrow ? <p className="kf-eyebrow">{eyebrow}</p> : null}
          <h1>{title}</h1>
          {body ? <p className="kf-lead">{body}</p> : null}
          {primary || secondary ? <div className="kf-actions">{primary ? <Button href={primary.href}>{primary.label}</Button> : null}{secondary ? <Button kind="secondary" href={secondary.href}>{secondary.label}</Button> : null}</div> : null}
          {facts ? <ul className="kf-hero-facts">{facts.map((f) => <li key={f}>{f}</li>)}</ul> : null}
        </div>
        {picture ? <div className="kf-stage kf-hero-stage">{picture}</div> : null}
      </div>
      {window ? <div className="kf-wrap kf-hero-window"><ProductWindow {...window} /></div> : null}
    </section>
  );
}
