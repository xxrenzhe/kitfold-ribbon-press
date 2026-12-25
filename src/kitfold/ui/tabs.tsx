import { Tabs as T } from '@base-ui/react/tabs';
import type { ReactNode } from 'react';

/** Tabs. Arrow keys open the next one; only the open panel is in the tab order. */
export function Tabs({ label, items, value, onChange, className = '' }: { label: string; items: { id: string; label: ReactNode; content: ReactNode }[]; value?: string; onChange?: (id: string) => void; className?: string }) {
  return (
    <T.Root className={`kf-tabs ${className}`} defaultValue={value === undefined ? items[0]?.id : undefined} value={value} onValueChange={(v) => onChange?.(String(v))}>
      <T.List activateOnFocus className="kf-tab-list" aria-label={label}>{items.map((i) => <T.Tab key={i.id} value={i.id} className="kf-tab">{i.label}</T.Tab>)}<T.Indicator className="kf-tab-mark" /></T.List>
      {items.map((i) => <T.Panel key={i.id} value={i.id} className="kf-tab-panel">{i.content}</T.Panel>)}
    </T.Root>
  );
}
