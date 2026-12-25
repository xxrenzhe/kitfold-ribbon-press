import { useEffect, useState } from 'react';
import type { SiteHeaderProps } from '../types';
import { Flyout } from '../ui/flyout';
import { Anchor, Button } from '../ui/link';
import { Sheet } from '../ui/sheet';

const here = (href?: string) => typeof location !== 'undefined' && !!href && location.pathname === href;
export function SiteHeader({ brand, mark, nav, signIn, cta }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(scrollY > 8); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  const close = () => setOpen(false);
  const logo = <Anchor href="/" className="kf-brand" aria-label={`${brand}, home`} onClick={close}>{mark}<span>{brand}</span></Anchor>;
  return (
    <>
      <a className="kf-skip" href="#main">Skip to content</a>
      <header className="kf-header" data-scrolled={scrolled || undefined}>
        <div className="kf-wrap kf-header-row">
          {logo}
          <nav className="kf-nav" aria-label="Main">{nav.map((n) => n.items ? <Flyout key={n.label} item={n} /> : <Anchor key={n.label} href={n.href!} className="kf-nav-link" aria-current={here(n.href) ? 'page' : undefined}>{n.label}</Anchor>)}</nav>
          <div className="kf-header-end">
            {signIn ? <Button kind="quiet" size="small" href={signIn.href} className="kf-signin">{signIn.label}</Button> : null}
            <Button size="small" href={cta.href}>{cta.label}</Button>
            <Sheet place="side" title="Menu" hideTitle open={open} onOpenChange={setOpen} triggerLabel="Open menu" triggerClass="kf-icon-btn kf-burger"
              trigger={<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>}>
              <nav className="kf-side-nav" aria-label="Phone">
                {nav.map((n) => n.items ? <div key={n.label} className="kf-side-group"><p>{n.label}</p>{n.items.map((l) => <Anchor key={l.href} href={l.href} onClick={close}>{l.label}</Anchor>)}</div> : <Anchor key={n.label} href={n.href!} onClick={close} aria-current={here(n.href) ? 'page' : undefined}>{n.label}</Anchor>)}
                <div className="kf-side-end" onClick={close}><Button size="wide" href={cta.href}>{cta.label}</Button>{signIn ? <Button kind="secondary" size="wide" href={signIn.href}>{signIn.label}</Button> : null}</div>
              </nav>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
