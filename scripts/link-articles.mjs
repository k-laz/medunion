// Rehype plugin: in a service page's description, the first mention of a topic
// we have an article on becomes a link to that article (the words and pages are
// in src/data/service-articles.mjs). The page then knows which articles its text
// links to (`articleLinks` in its frontmatter), so ServicePage.astro lists only
// the others under the description.
//
// Runs at build on the Markdown of services only (both sites). The service
// files themselves are not changed, so `npm run convert` and /admin/ edits keep
// their links.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { serviceArticleLinks, termRegex, covers } from '../src/data/service-articles.mjs';

// No more than this many article links in one description.
const MAX_LINKS = 5;
// Never link inside these.
const SKIP = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'code', 'pre', 'button', 'script', 'style', 'figcaption']);

/** Addresses of articles hidden at /admin/ ("Скрыть с сайта"): no links to them. */
function hiddenArticles(root) {
  const out = new Set();
  const walk = (dir) => {
    if (!existsSync(dir)) return;
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.md')) {
        const fm = readFileSync(p, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
        const url = fm.match(/^url:\s*"?([^"\n]*)"?\s*$/m)?.[1];
        if (url && /^hidden:\s*true\s*$/m.test(fm)) out.add(url);
      }
    }
  };
  walk(root);
  return out;
}

/**
 * Link the first mention of each article's words in a hast tree.
 * Exported apart from the plugin so it can be tried on its own.
 * @returns the article addresses linked, in page order
 */
export function linkTree(tree, pageUrl, articles = serviceArticleLinks) {
  const cands = articles
    .filter((a) => a.terms?.length && (!a.only || (a.pages ?? []).some((p) => covers(p, pageUrl))))
    .map((a) => ({ url: a.url, res: a.terms.map(termRegex) }));
  const linked = [];
  const visit = (node) => {
    if (!node.children || linked.length >= MAX_LINKS) return;
    if (node.type === 'element' && SKIP.has(node.tagName)) return;
    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      if (child.type !== 'text') { visit(child); continue; }
      if (linked.length >= MAX_LINKS) return;
      // earliest match in this text among the articles not linked yet
      let best = null;
      for (const c of cands) {
        if (linked.includes(c.url)) continue;
        for (const re of c.res) {
          const m = re.exec(child.value);
          if (m && (!best || m.index < best.m.index)) best = { c, m };
        }
      }
      if (!best) continue;
      const { c, m } = best;
      const before = child.value.slice(0, m.index);
      const after = child.value.slice(m.index + m[0].length);
      const link = { type: 'element', tagName: 'a', properties: { href: c.url, className: ['article-link'] }, children: [{ type: 'text', value: m[0] }] };
      const parts = [before && { type: 'text', value: before }, link, after && { type: 'text', value: after }].filter(Boolean);
      node.children.splice(i, 1, ...parts);
      linked.push(c.url);
      // carry on with the text after the link
      i += parts.length - (after ? 2 : 1);
    }
  };
  visit(tree);
  return linked;
}

export default function linkArticles() {
  const hidden = hiddenArticles(new URL('../src/content/articles', import.meta.url).pathname);
  const articles = serviceArticleLinks.filter((a) => !hidden.has(a.url));
  return (tree, file) => {
    const path = String(file.path ?? file.history?.[0] ?? '').replaceAll('\\', '/');
    if (!/\/src\/content(-kansk)?\/services\//.test(path)) return;
    const fm = file.data?.astro?.frontmatter;
    if (!fm) return;
    fm.articleLinks = linkTree(tree, String(fm.url ?? ''), articles);
  };
}
