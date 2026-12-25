import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import type { ReactNode } from 'react';

/** One choice out of a few, side by side (or as a list of cards with look "cards"). A radio group: arrow keys change it. */
export function Segmented<V extends string>({ label, options, value, onChange, look = 'pill', name }: { label: string; options: { value: V; label: ReactNode; note?: ReactNode }[]; value: V; onChange: (v: V) => void; look?: 'pill' | 'cards'; name?: string }) {
  return (
    <RadioGroup className={`kf-seg kf-seg-${look}`} aria-label={label} value={value} onValueChange={(v) => onChange(v as V)} name={name}>
      {options.map((o) => <Radio.Root key={o.value} value={o.value} className="kf-seg-item" nativeButton render={<button type="button" />}><span className="kf-seg-label">{o.label}</span>{o.note ? <span className="kf-seg-note">{o.note}</span> : null}</Radio.Root>)}
    </RadioGroup>
  );
}
