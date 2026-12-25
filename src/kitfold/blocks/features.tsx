import type { FeaturesProps } from '../types';
import { Anchor } from '../ui/link';
import { ProductWindow } from './product-window';

export function Features({ id, layout, title, body, picture, items }: FeaturesProps) {
  const List = layout === 'steps' ? 'ol' : 'ul';
  return (
    <section className={`kf-section kf-features kf-features-${layout}`} id={id}>
      <div className="kf-wrap">
        <div className="kf-section-head"><h2>{title}</h2>{body ? <p>{body}</p> : null}</div>
        {picture ? <div className="kf-stage kf-features-stage">{picture}</div> : null}
        <List className="kf-feature-list" data-count={items.length}>
          {items.map((f, i) => (
            <li key={f.title} id={f.id} className="kf-feature" data-picture={f.picture ? '' : undefined}>
              <div className="kf-feature-text">
                {layout === 'steps' ? <span className="kf-step-mark">{f.time ?? i + 1}</span> : null}
                <h3>{f.title}</h3><p>{f.body}</p>
                {f.points ? <ul className="kf-points">{f.points.map((p) => <li key={p}>{p}</li>)}</ul> : null}
                {f.link ? <Anchor href={f.link.href} className="kf-link">{f.link.label}</Anchor> : null}
              </div>
              {f.view ? <div className="kf-feature-view"><ProductWindow compact label={f.view.heading ?? f.view.label} views={[f.view]} /></div> : null}
              {f.picture ? <div className="kf-stage kf-feature-stage">{f.picture}</div> : null}
            </li>
          ))}
        </List>
      </div>
    </section>
  );
}
