// The content every block takes. The same props work in every Kitfold style: change the style, keep the content.
import type { ReactNode } from 'react';

export type Tone = 'good' | 'warn' | 'bad' | 'neutral';
export interface LinkItem { label: string; href: string }
export interface NavItem extends Partial<LinkItem> { label: string; note?: string; items?: (LinkItem & { note?: string })[] }
export type Cell = string | { text: string; tone?: Tone; mono?: boolean };

/** One screen of the product, drawn in code. Give the parts the screen needs; leave out the rest. */
export interface WindowView {
  id: string;
  label: string;                                   // the tab, and the name of the screen
  heading?: string;
  note?: string;                                   // small text beside the heading, for example "Sample data"
  actions?: string[];                              // looks of buttons inside the drawing; they do nothing
  facts?: { label: string; value: string; tone?: Tone }[];
  columns?: string[];
  rows?: Cell[][];
  timeline?: { title: string; body?: string; time?: string; tone?: Tone }[];
  code?: { title?: string; text: string };
  aside?: { title: string; items: { text: string; done?: boolean }[] };
  drawing?: ReactNode;                             // your own drawing in place of the parts above: the thing the product makes, as its reader sees it
}
export interface ProductWindowProps { label: string; /** The domain only; it stays while the tabs change. */ address?: string; views: WindowView[]; compact?: boolean }

export interface SiteHeaderProps { brand: string; mark?: ReactNode; nav: NavItem[]; signIn?: LinkItem; cta: LinkItem }
/** picture: the signature picture of this product, drawn by you. It takes the place of the art of the style.
 *  size "home" is the opening of the home page, with the art of the style; "page" is the quieter head of any other page. */
export interface HeroProps {
  size?: 'home' | 'page'; eyebrow?: string; title: string; body?: string;
  primary?: LinkItem; secondary?: LinkItem; facts?: string[]; window?: ProductWindowProps; picture?: ReactNode;
}
/** grid: short cards. rows: text beside a piece of the product, sides alternate. steps: numbered or timed, in order. */
export interface FeaturesProps {
  id?: string; layout: 'grid' | 'rows' | 'steps'; title: string; body?: string;
  picture?: ReactNode;                             // one wide drawing above the items, for example the course of the day
  items: { title: string; body: string; id?: string; points?: string[]; time?: string; link?: LinkItem; view?: WindowView; picture?: ReactNode }[];
}
export type Billing = 'monthly' | 'yearly';
/** Prices in whole units of the currency. yearly is the full price of one year. */
export interface Plan { id: string; name: string; forWhom: string; monthly: number; yearly: number; limit?: string; amount?: number; points: string[]; cta?: string; featured?: boolean }
export interface PricingProps {
  title?: string; body?: string; plans: Plan[]; signupPath: string; currency?: string; yearlyNote?: string;
  /** Adds a slider that picks the plan by volume; needs "amount" on each plan. */
  volume?: { label: string; unit: string };
  note?: string;
}
export interface CompareProps { title: string; plans: { id: string; name: string }[]; groups: { title: string; rows: { label: string; note?: string; values: (string | boolean)[] }[] }[] }
export interface FaqProps { title: string; body?: string; items: { q: string; a: string }[] }
export interface SignupProps {
  title: string; body?: string; plans: Plan[]; currency?: string; yearlyNote?: string; button?: string; points?: string[];
  confirm: { title: string; body: string };        // shown in place of the form; {name}, {email} and {plan} are filled in
  onSubmit?: (v: { name: string; email: string; password: string; plan: string; billing: Billing }) => void | Promise<void>;
}
export interface CtaBandProps { title: string; body?: string; primary: LinkItem; secondary?: LinkItem; picture?: ReactNode }
export interface SiteFooterProps { brand: string; mark?: ReactNode; line?: string; columns: { title: string; links: LinkItem[] }[]; note?: string }
