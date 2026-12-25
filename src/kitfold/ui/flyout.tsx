import { Popover } from '@base-ui/react/popover';
import { useState } from 'react';
import type { NavItem } from '../types';
import { Anchor } from './link';

/** A navigation item that opens a small list of links. Opens on hover and on press, closes on Escape and after a choice. */
export function Flyout({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger className="kf-nav-link" openOnHover delay={80} closeDelay={120}>{item.label}
        <svg className="kf-chevron" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={10} align="start" className="kf-flyout-pos">
          <Popover.Popup className="kf-flyout">
            <ul>{item.items!.map((l) => <li key={l.href}><Anchor href={l.href} onClick={() => setOpen(false)}><b>{l.label}</b>{l.note ? <span>{l.note}</span> : null}</Anchor></li>)}</ul>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
