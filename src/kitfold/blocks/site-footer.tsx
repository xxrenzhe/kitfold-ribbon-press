import type { SiteFooterProps } from '../types';
import { Anchor } from '../ui/link';

export const SiteFooter = ({ brand, mark, line, columns, note }: SiteFooterProps) => (
  <footer className="kf-footer">
    <div className="kf-wrap kf-footer-row">
      <div className="kf-footer-brand"><Anchor href="/" className="kf-brand" aria-label={`${brand}, home`}>{mark}<span>{brand}</span></Anchor>{line ? <p>{line}</p> : null}</div>
      {columns.map((c) => <nav key={c.title} aria-label={c.title}><p className="kf-footer-title">{c.title}</p><ul>{c.links.map((l) => <li key={l.label}><Anchor href={l.href}>{l.label}</Anchor></li>)}</ul></nav>)}
    </div>
    {note ? <div className="kf-wrap kf-footer-note">{note}</div> : null}
  </footer>
);
