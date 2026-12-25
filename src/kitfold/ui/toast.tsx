import { Toast as T } from '@base-ui/react/toast';
import type { ReactNode } from 'react';

const List = () => { const { toasts } = T.useToastManager(); return <>{toasts.map((t) => <T.Root key={t.id} toast={t} className="kf-toast"><T.Title className="kf-toast-title" /><T.Description className="kf-toast-body" /><T.Close className="kf-icon-btn" aria-label="Dismiss">×</T.Close></T.Root>)}</>; };
/** Put once around the app. Then: const say = useToast(); say('Copied'). Announced to screen readers, pauses while hovered. */
export const Toasts = ({ children }: { children: ReactNode }) => <T.Provider timeout={4000} limit={3}>{children}<T.Portal><T.Viewport className="kf-toasts"><List /></T.Viewport></T.Portal></T.Provider>;
export const useToast = () => { const m = T.useToastManager(); return (title: string, description?: string) => { m.add({ title, description }); }; };
