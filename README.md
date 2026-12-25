# Ribbon Press

A website style for software products: warm paper, a book serif, near-black buttons and one striped ribbon. It comes as React code that you own, with a guide for your coding agent.

![The opening of a sample site in the Ribbon Press style](preview.png)

*A sample site built from these parts. The product and its data are invented.*

## Start a new site

```bash
npx shadcn@latest init xxrenzhe/kitfold-ribbon-press/ribbon-press --template vite --name my-site
cd my-site
npm run dev
```

You get a new Vite, React and Tailwind 4 project with the style, its fonts and a start page.

Then tell your coding agent what the site is for:

> Read src/kitfold/GUIDE.md. Then build a site for this product: who it is for, what it does, what it costs.

It is meant for new sites. In a project that already exists it replaces `src/App.tsx`.

## What is in it

| | |
|---|---|
| Blocks | Header, hero, product window, features, pricing, comparison, questions, signup form, closing band, footer |
| Parts | Button, sheet, tabs, accordion, slider, segmented control, field, toast |
| `theme.css` | Every color, font, size, corner and shadow, each with a name |
| `GUIDE.md` | What your agent reads first: the pages, the props of every block, the rules of the style |
| `check.mjs` | Names every color, corner and link that does not belong, with its line |

The blocks take content as props, so you write words and data, not markup. Menus, dialogs, tabs and sliders get their keyboard and focus behavior from [Base UI](https://base-ui.com).

After your pages are written:

```bash
npm run build
node src/kitfold/check.mjs
```

## When to choose something else

- You need a dark mode. This style is light only.
- You are building a shop, a catalog or an app that lives from photographs.
- You want single components for an app that already has its own look.

## Fonts

Newsreader, Inter and JetBrains Mono are installed from npm (`@fontsource-variable/…`). They are not in this repository. Each is under the SIL Open Font License.

## License

[MIT](LICENSE). It covers the files in this repository.

Ribbon Press is made by [Kitfold](https://kitfold.dev). This repository is written from Kitfold's own source, so changes land there first; [issues](https://github.com/xxrenzhe/kitfold-ribbon-press/issues) are welcome here.
