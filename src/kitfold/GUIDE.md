# Ribbon Press: plan for a software site

Warm near-white paper, Newsreader headings, quiet gray-brown Inter text, near-black pill buttons and 1px lines. The picture of the product stands on a blush field and is drawn in plum, berry, rose and white; the closing is dark plum.

It is installed: the parts are in src/kitfold, the fonts come from npm, and src/index.css loads the style.

## First: the signature picture
The style gives the type, the colors, the spacing and parts that work. It cannot know what this product is. One picture has to say that, and only you can draw it, from the brief. Do this before the pages; put it in src/picture.tsx.
1. Find it. Name the one thing that changes when the product does its job. Then find a real object, from the world of the people who buy it or from the brand name, that can show exactly this change. Write the idea down in one sentence at the top of the file.
   Test it twice. Without the headline, does the picture still say what the product does? On the site of a product from another field, would it be wrong? If either answer is no, look for another one. Globes, networks of dots, cubes, abstract waves, gears, rockets and laptops fail the second test.
2. Draw it as an SVG component whose props are the state, for example <Board ready={2} />. Compute the shapes from the numbers, so that picture and numbers always agree. Few, large, flat shapes with clear outlines against the ground; it should be recognized at a glance and still read at 330px wide. Words inside are real data (a name, a number, a state), never decoration, and at least 13px on the page.
   Colors, by name: var(--kf-art-ground) is the field it stands on, art-paper a light or raised thing, art-ink outlines and words, art-1 to art-4 the strong colors, art-soft a quiet one. On art-1 and art-2 write with var(--kf-page).
3. Let the visitor use it in the opening: one or two of the style's Buttons, or a Segmented, change the state, and the picture and its numbers follow at once. The first state must already tell the story. Say the state in words too (aria-label on the svg, and a line with aria-live="polite" for the change).
4. Use the same idea through the whole site, each time in another state or from closer: the cards, the example, the closing, and very small as mark in SiteHeader and SiteFooter. Never the same drawing twice. In the closing band draw with art-3, art-4 and on-band, since the ground there is dark.
Then look at each view: when the product makes something other people see (a document, a page, a message), draw that thing itself, as they see it, with drawing in the view, instead of one more table. No two views on a page should look alike.

## Pages
- / → src/pages/Home.tsx
  - Hero size="home" with picture: the signature picture, which the visitor can change
  - Features layout="grid" (the abilities in short), each item with a picture: the same idea in another state or seen from closer
  - Features layout="rows" with a view for each of two or three abilities
  - Features layout="steps" (one example from start to end) with picture: the same idea over the course of the example, wide
  - Faq
  - CtaBand with picture
- /product → src/pages/Product.tsx
  - Hero size="page"
  - Features layout="rows", one item for each ability with an id, points and a view of its own; at least two of them with a drawing
  - CtaBand
- /pricing → src/pages/Pricing.tsx
  - Hero size="page"
  - Pricing with signupPath="/signup" (volume adds the slider)
  - Compare
  - Faq
  - CtaBand
- /signup → src/pages/Signup.tsx
  - Signup (reads plan and billing from the address, checks the fields, shows the confirmation)

## Rules
- Write content and pages. Do not edit files in src/kitfold; the parts already handle phone width, keyboard, focus, errors and reduced motion.
- One style for the whole site. Do not install a second one.
- For anything the blocks do not cover, compose the parts (Button, Sheet, Tabs, Accordion, Slider, Segmented, Field, ProductWindow) and Tailwind classes of the style: bg-surface, text-text-2, border-line, rounded-card, text-h2, font-mono. Other colors, radii and font sizes do not exist here.
- Put facts, plans, questions and window screens in src/content.ts, once. Pricing and Signup take the same plans array.
- Make each window screen show a different piece of the product, with believable sample rows, and mark it note: "Sample data".
- Do not invent customers, quotes, numbers or promises that were not given.
- When the pages are written: npm run build, then `node src/kitfold/check.mjs`, and repair what it lists.
- The home Hero has the words at the left and the picture at the right, on a blush field that runs to the edge of the screen. The picture may be about as high as it is wide (a viewBox near 600 by 560).
- Put CtaBand last in main: the footer then joins the plum ground by itself.
- On every other page use Hero with size "page". Directly before Pricing it is centered by itself.
- Do not make headings larger. The order comes from the typeface, the color and the space.
- Raspberry (accent) marks small things only: a tick, a dot, the slider. Never use it for a button, a ground or long text. Outside the picture there are no colored fields.
- One primary button in a group; the other is secondary.
- Cards of Features hold a picture or a quiet line drawing that comes by itself. Do not add icons, badges or shadows to them.
- Compare on the same page as Pricing marks the column of the chosen plan by itself; keep the plans in the same order in both.

## App
```tsx
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { KitfoldLinks, SiteFooter, SiteHeader, Toasts } from './kitfold';
// <BrowserRouter> goes around this in main.tsx; import './index.css' there.
<Toasts><KitfoldLinks link={({ href, ...p }) => <Link to={href} {...p} />}>
  <SiteHeader … /><main id="main"><Routes>…</Routes></main><SiteFooter … />
</KitfoldLinks></Toasts>
// On a change of location: scroll to the element of location.hash, or to the top. Set document.title for each page.
```

## Everything is imported from './kitfold'. The props, complete:
```ts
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
```
Parts: Button {kind primary|secondary|quiet, size small|wide, href}, Sheet {trigger, triggerClass, title}, Tabs {label, items}, Accordion {items}, Slider {label, stops, value, onChange}, Segmented {label, options, value, onChange}, Field {label, help, error}, useToast()(title, body). Copy a part only if a block does not cover the case.