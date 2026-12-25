import { Slider as S } from '@base-ui/react/slider';

/** A slider over named stops, for example the volumes of the plans. */
export function Slider({ label, stops, value, onChange }: { label: string; stops: string[]; value: number; onChange: (index: number) => void }) {
  return (
    <S.Root className="kf-slider" min={0} max={stops.length - 1} step={1} value={value} onValueChange={(v) => onChange(Number(v))}>
      <S.Control className="kf-slider-control"><S.Track className="kf-slider-track"><S.Indicator className="kf-slider-fill" /><S.Thumb className="kf-slider-thumb" getAriaLabel={() => label} getAriaValueText={() => stops[value] ?? ''} /></S.Track></S.Control>
      <div className="kf-slider-stops" aria-hidden="true">{stops.map((s, i) => <span key={s} data-on={i === value || undefined}>{s}</span>)}</div>
    </S.Root>
  );
}
