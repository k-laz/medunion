// Markdown plugin (Sätteri, Astro's Markdown processor): in a service page's
// description, the first mention of a topic we have an article on becomes a
// link to that article (the words and pages are in
// src/data/service-articles.mjs). The page then knows which articles its text
// links to (`articleLinks` in its frontmatter), so ServicePage.astro lists only
// the others under the description.
//
// Runs at build on the Markdown of services only (both sites). The service
// files themselves are not changed, so `npm run convert` and /admin/ edits keep
// their links.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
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

/** The articles whose words may be linked on the page at `pageUrl`. */
function candidates(pageUrl, articles) {
  return articles
    .filter((a) => a.terms?.length && (!a.only || (a.pages ?? []).some((p) => covers(p, pageUrl))))
    .map((a) => ({ url: a.url, res: a.terms.map(termRegex) }));
}

/**
 * Split one text into text and link nodes, linking the first mention of each
 * article not linked yet (`linked` is updated). Returns null when nothing matched.
 */
function splitText(value, cands, linked) {
  const parts = [];
  let rest = value;
  while (linked.length < MAX_LINKS) {
    let best = null;
    for (const c of cands) {
      if (linked.includes(c.url)) continue;
      for (const re of c.res) {
        const m = re.exec(rest);
        if (m && (!best || m.index < best.m.index)) best = { c, m };
      }
    }
    if (!best) break;
    const { c, m } = best;
    if (m.index > 0) parts.push({ type: 'text', value: rest.slice(0, m.index) });
    parts.push({ type: 'element', tagName: 'a', properties: { href: c.url, className: ['article-link'] }, children: [{ type: 'text', value: m[0] }] });
    linked.push(c.url);
    rest = rest.slice(m.index + m[0].length);
  }
  if (!parts.length) return null;
  if (rest) parts.push({ type: 'text', value: rest });
  return parts;
}

/**
 * The same on a plain hast tree, for trying the words on the service files
 * without a build. Returns the article addresses linked, in page order.
 */
export function linkTree(tree, pageUrl, articles = serviceArticleLinks) {
  const cands = candidates(pageUrl, articles);
  const linked = [];
  const visit = (node) => {
    if (!node.children) return;
    if (node.type === 'element' && SKIP.has(node.tagName)) return;
    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      if (child.type !== 'text') { visit(child); continue; }
      const parts = splitText(child.value, cands, linked);
      if (!parts) continue;
      node.children.splice(i, 1, ...parts);
      i += parts.length - 1;
    }
  };
  visit(tree);
  return linked;
}

const hidden = hiddenArticles(fileURLToPath(new URL('../src/content/articles', import.meta.url)));
const articles = serviceArticleLinks.filter((a) => !hidden.has(a.url));

/** Sätteri plugin entry: made fresh for each Markdown file. */
export default function linkArticles(doc) {
  const path = doc.fileURL ? fileURLToPath(doc.fileURL).replaceAll('\\', '/') : '';
  if (!/\/src\/content(-kansk)?\/services\//.test(path)) return null;
  const fm = doc.data?.astro?.frontmatter;
  if (!fm) return null;
  const cands = candidates(String(fm.url ?? ''), articles);
  const linked = [];
  return {
    name: 'link-articles',
    text(node, ctx) {
      if (linked.length >= MAX_LINKS) return;
      for (let p = ctx.parent(node); p; p = ctx.parent(p)) {
        if (p.type === 'element' && SKIP.has(p.tagName)) return;
      }
      const parts = splitText(node.value, cands, linked);
      if (!parts) return;
      ctx.replaceNode(node, parts);
      ctx.data.astro.frontmatter.articleLinks = [...linked];
    },
  };
}
