import { Accordion as A } from '@base-ui/react/accordion';
import type { ReactNode } from 'react';

/** Questions that open. The height is animated by the style through --accordion-panel-height. */
export function Accordion({ items, openFirst }: { items: { id: string; title: ReactNode; content: ReactNode }[]; openFirst?: boolean }) {
  return (
    <A.Root className="kf-accordion" defaultValue={openFirst && items[0] ? [items[0].id] : []}>
      {items.map((i) => (
        <A.Item key={i.id} value={i.id} className="kf-acc-item">
          <A.Header className="kf-acc-head"><A.Trigger className="kf-acc-trigger"><span>{i.title}</span>
            <svg className="kf-acc-sign" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path className="kf-acc-sign-v" d="M8 3v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </A.Trigger></A.Header>
          <A.Panel className="kf-acc-panel"><div className="kf-acc-body">{i.content}</div></A.Panel>
        </A.Item>
      ))}
    </A.Root>
  );
}
