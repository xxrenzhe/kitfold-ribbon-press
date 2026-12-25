import { Dialog } from '@base-ui/react/dialog';
import type { ReactNode } from 'react';

/** A dialog. place "side" slides in from the edge and is the phone menu; "center" is an ordinary dialog.
 *  Escape and a click outside close it, focus stays inside and returns to the trigger. */
export function Sheet({ trigger, triggerLabel, triggerClass = '', title, hideTitle, place = 'center', open, onOpenChange, children }: {
  trigger?: ReactNode; triggerLabel?: string; triggerClass?: string; title: string; hideTitle?: boolean; place?: 'center' | 'side'; open?: boolean; onOpenChange?: (open: boolean) => void; children: ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger ? <Dialog.Trigger className={triggerClass} aria-label={triggerLabel}>{trigger}</Dialog.Trigger> : null}
      <Dialog.Portal>
        <Dialog.Backdrop className="kf-scrim" />
        <Dialog.Popup className={`kf-sheet kf-sheet-${place}`}>
          <div className="kf-sheet-head">
            <Dialog.Title className={hideTitle ? 'kf-sr' : 'kf-sheet-title'}>{title}</Dialog.Title>
            <Dialog.Close className="kf-icon-btn" aria-label="Close"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></Dialog.Close>
          </div>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
