// check_site: does a finished site keep to its style, and do its links lead somewhere?
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const walk = (d) => existsSync(d) ? readdirSync(d).flatMap((n) => { const p = path.join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; }) : [];
export const hash = (t) => createHash('sha256').update(t).digest('hex').slice(0, 16);
export function checkSite(dir) {
  const out = []; const src = path.join(dir, 'src'); const lockFile = path.join(src, 'kitfold/installed.json');
  if (!existsSync(lockFile)) return ['No Kitfold style is installed in src/kitfold. Run add first.'];
  const lock = JSON.parse(readFileSync(lockFile, 'utf8'));
  for (const [f, h] of Object.entries(lock.files)) { const p = path.join(dir, f); if (!existsSync(p)) out.push(`${f} is gone. Run add again.`); else if (hash(readFileSync(p)) !== h) out.push(`${f} was changed. Undo it, or write your own part outside src/kitfold.`); }
  const own = walk(src).filter((f) => /\.(tsx?|css)$/.test(f) && !f.includes(`${path.sep}kitfold${path.sep}`) && !['index.css', 'components/ui/button.tsx', 'components/theme-provider.tsx'].includes(path.relative(src, f).split(path.sep).join('/')));
  // a see-through token (text-page/75) shows a color the style never chose
  const tw = walk(path.join(src, 'kitfold')).find((f) => f.endsWith('tailwind.css'));
  const names = tw ? [...readFileSync(tw, 'utf8').matchAll(/--color-([\w-]+):var/g)].map((m) => m[1]).sort((a, b) => b.length - a.length) : [];
  const faded = names.length ? new RegExp(`-(?:${names.join('|')})/(?:\\d|\\[|\\()`) : null;
  const routes = new Set(), links = [], ids = new Set();
  for (const f of own) {
    const text = readFileSync(f, 'utf8'); const name = path.relative(dir, f);
    text.split('\n').forEach((l, i) => {
      const at = `${name}:${i + 1}`;
      if (/(?:color|background|fill|stroke|border|shadow)[a-zA-Z-]*["']?\s*[:=]\s*[{"'`\s]*(?:#[0-9a-f]{3,8}\b|(?:rgb|hsl|oklch)a?\()/i.test(l) || /-\[(?:#|rgb|hsl|oklch)/i.test(l)) out.push(`${at}: a color that is not of the style. Use var(--kf-…) or a class such as text-text-2.`);
      if (faded?.test(l) || /color-mix\(/.test(l)) out.push(`${at}: a color made see-through or mixed. Use a whole color of the style: text-text-2 or text-text-3 for quieter text, border-line for a thin line.`);
      if (/rounded-(?:sm|md|lg|xl|[2-9]xl|full)\b|rounded-\[(?!var)|border-?[rR]adius["']?\s*:\s*["']?\d/.test(l)) out.push(`${at}: a corner radius that is not of the style. Use rounded-control, -card, -window, -chip or -pill.`);
      if (/['"][^'"]*components\/ui\/button['"]/.test(l)) out.push(`${at}: the button of another look. Take Button from src/kitfold.`);
      if (/<button\b/.test(l)) out.push(`${at}: a button written by hand. Use Button.`);
      if (/<(?:input|dialog|details)\b/.test(l)) out.push(`${at}: use Field, Sheet or Accordion here.`);
    });
    for (const m of text.matchAll(/<Route\b[^>]*?\bpath=["']([^"']+)["']/g)) routes.add(m[1]);
    for (const m of text.matchAll(/\bpath:\s*["'](\/[^"']*)["']/g)) routes.add(m[1]);
    for (const m of text.matchAll(/\b(?:href|to|signupPath)\s*[:=]\s*\{?["'`]([/#][^"'`$]*)/g)) links.push([name, m[1]]);
    for (const m of text.matchAll(/\bid\s*[:=]\s*\{?["']([\w-]+)["']/g)) ids.add(m[1]);
  }
  ids.add('main'); ids.add('plans');
  if (routes.size) for (const [f, l] of links) { const [p, h] = l.split('?')[0].split('#'); if (p && !routes.has(p)) out.push(`${f}: ${l} leads to no page. Pages: ${[...routes].join(' ')}`); const id = l.split('#')[1]; if (id && !ids.has(id)) out.push(`${f}: #${id} (${l}) is on no page.`); void h; }
  const all = own.map((f) => readFileSync(f, 'utf8')).join('\n');
  if (/<Hero\b/.test(all) && !/\bpicture=\{/.test(all)) out.push('No signature picture. Draw one from the product and give it to the home Hero (plan_site says how).');
  const page = path.join(dir, 'index.html');
  if (existsSync(page) && /<title>\s*(?:vite-app|Vite \+[^<]*|)\s*<\/title>/i.test(readFileSync(page, 'utf8'))) out.push('index.html: the title is still that of an empty project. Write the name of the product and what it does.');
  if (/kitfold\/start['"]/.test(all)) out.push('src/App.tsx still shows the start page. Build the pages that src/kitfold/GUIDE.md names, then show them there.');
  else if (!own.some((f) => /id=["']main["']/.test(readFileSync(f, 'utf8')))) out.push('No <main id="main">. The skip link leads there.');
  return [...new Set(out)];
}
// Run by itself, from the folder of the project: node src/kitfold/check.mjs
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) { const r = checkSite(process.cwd()); console.log(r.length ? r.join('\n') : 'The site keeps to its style, and every link leads somewhere.'); process.exit(r.length ? 1 : 0); }
