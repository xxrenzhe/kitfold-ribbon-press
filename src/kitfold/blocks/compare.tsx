import { Fragment } from 'react';
import type { CompareProps } from '../types';

const Value = ({ v }: { v: string | boolean }) => typeof v === 'string' ? <>{v}</> : v
  ? <svg className="kf-yes" viewBox="0 0 16 16" width="16" height="16" role="img" aria-label="Yes"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  : <span className="kf-no" role="img" aria-label="No">–</span>;
export function Compare({ title, plans, groups }: CompareProps) {
  return (
    <section className="kf-section kf-compare">
      <div className="kf-wrap">
        <div className="kf-section-head"><h2>{title}</h2></div>
        <div className="kf-table-scroll" tabIndex={0} role="region" aria-label={title}>
          <table role="table">
            <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col"><span className="kf-sr">Feature</span></th>{plans.map((p) => <th role="columnheader" key={p.id} scope="col">{p.name}</th>)}</tr></thead>
            <tbody role="rowgroup">{groups.map((g) => <Fragment key={g.title}><tr role="row" className="kf-compare-group"><th role="rowheader" colSpan={plans.length + 1} scope="colgroup">{g.title}</th></tr>{g.rows.map((r) => <tr role="row" key={r.label}><th role="rowheader" scope="row">{r.label}{r.note ? <small>{r.note}</small> : null}</th>{r.values.map((v, i) => <td role="cell" key={plans[i]!.id}><Value v={v} /></td>)}</tr>)}</Fragment>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
