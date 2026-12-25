import type { Cell, ProductWindowProps, WindowView } from '../types';
import { Tabs } from '../ui/tabs';

const CellText = ({ c }: { c: Cell }) => typeof c === 'string' ? <>{c}</> : <span className={`kf-cell${c.mono ? ' kf-mono' : ''}`} data-tone={c.tone}>{c.tone ? <i aria-hidden="true" /> : null}{c.text}</span>;
/** One screen of the product. */
export function WindowScreen({ v }: { v: WindowView }) {
  return (
    <div className="kf-screen" data-drawing={v.drawing ? '' : undefined} data-aside={v.aside ? '' : undefined}>
      {v.aside ? <div className="kf-screen-aside"><p className="kf-screen-aside-title">{v.aside.title}</p><ul>{v.aside.items.map((i) => <li key={i.text} data-done={i.done || undefined}><i aria-hidden="true" />{i.text}</li>)}</ul></div> : null}
      <div className="kf-screen-main">
        {v.heading || v.actions ? <div className="kf-screen-head"><p><b>{v.heading ?? v.label}</b>{v.note ? <span>{v.note}</span> : null}</p>{v.actions ? <div className="kf-screen-actions" aria-hidden="true">{v.actions.map((a, i) => <span key={a} data-main={i === v.actions!.length - 1 || undefined}>{a}</span>)}</div> : null}</div> : null}
        {v.drawing ? <div className="kf-screen-drawing">{v.drawing}</div> : null}
        {v.facts ? <dl className="kf-facts">{v.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd data-tone={f.tone}>{f.value}</dd></div>)}</dl> : null}
        {v.rows ? <div className="kf-table-scroll" tabIndex={0} role="region" aria-label={v.heading ?? v.label}><table className="kf-rows" role="table">{v.columns ? <thead role="rowgroup"><tr role="row">{v.columns.map((c) => <th role="columnheader" key={c} scope="col">{c}</th>)}</tr></thead> : null}<tbody role="rowgroup">{v.rows.map((r, i) => <tr role="row" key={i}>{r.map((c, j) => <td role="cell" key={j}><CellText c={c} /></td>)}</tr>)}</tbody></table></div> : null}
        {v.timeline ? <ol className="kf-timeline">{v.timeline.map((t) => <li key={t.title + t.time} data-tone={t.tone ?? 'neutral'}><i aria-hidden="true" /><div><b>{t.title}</b>{t.body ? <p>{t.body}</p> : null}</div>{t.time ? <time>{t.time}</time> : null}</li>)}</ol> : null}
        {v.code ? <figure className="kf-code">{v.code.title ? <figcaption>{v.code.title}</figcaption> : null}<pre tabIndex={0}><code>{v.code.text}</code></pre></figure> : null}
      </div>
    </div>
  );
}
/** The product, drawn in code, with a tab for each screen. */
export function ProductWindow({ label, address, views, compact }: ProductWindowProps) {
  const only = views.length === 1;
  return (
    <div className="kf-window" data-compact={compact || undefined} role="group" aria-label={label}>
      <div className="kf-window-bar"><span className="kf-dots" aria-hidden="true"><i /><i /><i /></span>{address ? <span className="kf-window-address">{address}</span> : null}{only ? <span className="kf-window-name">{views[0]!.label}</span> : null}</div>
      {only ? <WindowScreen v={views[0]!} /> : <Tabs className="kf-window-tabs" label={label} items={views.map((v) => ({ id: v.id, label: v.label, content: <WindowScreen v={v} /> }))} />}
    </div>
  );
}
