import { createContext, useContext, type ComponentProps, type ComponentType, type ReactNode } from 'react';

type A = ComponentProps<'a'> & { href: string };
const Native: ComponentType<A> = (p) => <a {...p} />;
const Ctx = createContext<ComponentType<A>>(Native);
/** Put your router's link here once, around the app: <KitfoldLinks link={RouterLink}>. Outside addresses and #parts stay plain links. */
export const KitfoldLinks = ({ link, children }: { link: ComponentType<A>; children: ReactNode }) => <Ctx.Provider value={link}>{children}</Ctx.Provider>;
export function Anchor(p: A) {
  const Inner = useContext(Ctx);
  return /^(https?:|mailto:|tel:|#)/.test(p.href) ? <Native {...p} /> : <Inner {...p} />;
}
export type ButtonKind = 'primary' | 'secondary' | 'quiet';
type ButtonProps = { kind?: ButtonKind; size?: 'small' | 'wide'; className?: string; children: ReactNode } & (({ href: string } & Omit<ComponentProps<'a'>, 'ref' | 'href'>) | ({ href?: undefined } & Omit<ComponentProps<'button'>, 'ref'>));
/** The one button of the style. With href it is a link, without it a button. */
export function Button({ kind = 'primary', size, className = '', ...rest }: ButtonProps) {
  const cls = `kf-btn kf-btn-${kind}${size ? ` kf-btn-${size}` : ''} ${className}`.trim();
  if (rest.href !== undefined) return <Anchor {...rest} className={cls} />;
  return <button type="button" {...rest} className={cls} />;
}
