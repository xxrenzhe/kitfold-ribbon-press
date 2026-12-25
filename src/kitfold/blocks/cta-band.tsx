import type { ReactNode } from 'react';
import type { CtaBandProps } from '../types';
import { Button } from '../ui/link';

export const CtaBandBase = ({ title, body, primary, secondary, picture, art }: CtaBandProps & { art?: ReactNode }) => (
  <section className="kf-band" data-picture={picture ? '' : undefined}>{art && !picture ? <div className="kf-band-art" aria-hidden="true">{art}</div> : null}
    <div className="kf-wrap kf-band-row"><div><h2>{title}</h2>{body ? <p>{body}</p> : null}</div><div className="kf-actions"><Button href={primary.href}>{primary.label}</Button>{secondary ? <Button kind="secondary" href={secondary.href}>{secondary.label}</Button> : null}</div>{picture ? <div className="kf-band-stage">{picture}</div> : null}</div>
  </section>
);
