import type { FaqProps } from '../types';
import { Accordion } from '../ui/accordion';

export const Faq = ({ title, body, items }: FaqProps) => (
  <section className="kf-section kf-faq">
    <div className="kf-wrap kf-faq-row">
      <div className="kf-section-head"><h2>{title}</h2>{body ? <p>{body}</p> : null}</div>
      <Accordion openFirst items={items.map((i) => ({ id: i.q, title: i.q, content: <p>{i.a}</p> }))} />
    </div>
  </section>
);
