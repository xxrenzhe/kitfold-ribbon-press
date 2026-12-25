import { Field as F } from '@base-ui/react/field';
import type { ComponentProps } from 'react';

/** A labelled input with help and error text tied to it. Pass error to mark it wrong. */
export function Field({ label, help, error, ...input }: { label: string; help?: string; error?: string } & Omit<ComponentProps<'input'>, 'ref' | 'value' | 'defaultValue'> & { value?: string; defaultValue?: string }) {
  return (
    <F.Root className="kf-field" invalid={!!error} name={input.name}>
      <F.Label className="kf-label">{label}</F.Label>
      <F.Control className="kf-input" {...input} />
      {help && !error ? <F.Description className="kf-help">{help}</F.Description> : null}
      {error ? <F.Error className="kf-error" match>{error}</F.Error> : null}
    </F.Root>
  );
}
