import { CtaBand, Faq, Hero, SiteFooter, SiteHeader, Toasts } from '.';

/** What a new project shows until its own pages exist. Replace it in src/App.tsx, then delete this file. */
export function Start() {
  const guide = { label: 'What is installed', href: '#installed' };
  return (
    <Toasts>
      <SiteHeader brand="Ribbon Press" nav={[{ label: 'What is installed', href: '#installed' }]} cta={guide} />
      <main id="main">
        <Hero size="page" eyebrow="Kitfold" title="Ribbon Press is ready" body="The colors and parts are in src/kitfold, and the fonts come from npm. Tell your coding agent what the site is for, and to read src/kitfold/GUIDE.md first." primary={guide} />
        <Faq title="What is installed" items={[
          { q: 'What do I say to my agent?', a: 'Read src/kitfold/GUIDE.md. Then build a site for this product: who it is for, what it does, what it costs.' },
          { q: 'What may I change?', a: 'Everything outside src/kitfold is yours. Inside it, the values are in theme.css.' },
          { q: 'How do I check the result?', a: 'Run node src/kitfold/check.mjs. It names each color, corner and link that does not belong, with its line.' },
        ]} />
        <CtaBand title="Replace this page" body="It is src/kitfold/start.tsx, shown by src/App.tsx." primary={guide} />
      </main>
      <SiteFooter brand="Ribbon Press" columns={[]} />
    </Toasts>
  );
}
