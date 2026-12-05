// The one price list. Every price on the site comes from src/data/prices/*.yml
// (Kansk site: src/data/prices-kansk/*.yml),
// one file per /ceny/ section; the admin page (/admin/) edits those files.
// Service and doctor pages name their prices in their own files; those names
// are only links into this list (by id, see slug.mjs): the price shown, and
// the current name, always come from here.
import { parse } from 'yaml';
import { slug } from './slug.mjs';

export interface PriceItem { id: string; name: string; price: number }
export interface PriceSection { file: string; title: string; page?: string; order: number; items: PriceItem[]; also: string[] }

// Krasnoyarsk prices in src/data/prices/, Kansk prices in src/data/prices-kansk/.
const all = import.meta.glob(['../data/prices/*.yml', '../data/prices-kansk/*.yml'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const dir = process.env.CITY === 'kansk' ? '/prices-kansk/' : '/prices/';
const files = Object.fromEntries(Object.entries(all).filter(([p]) => p.includes(dir)));

export const priceSections: PriceSection[] = Object.entries(files)
  .map(([path, raw]) => {
    const d = parse(raw) ?? {};
    const file = path.split('/').pop()!;
    const items: PriceItem[] = (d.items ?? []).map((it: { id?: string; name?: string; price?: unknown }, i: number) => {
      const name = String(it.name ?? '').trim();
      const price = Number(it.price);
      if (!name) throw new Error(`Цены: в файле ${file}, строка ${i + 1}: нет названия услуги`);
      if (!Number.isFinite(price) || price <= 0) throw new Error(`Цены: «${name}» (${file}): цена должна быть числом больше нуля, сейчас «${it.price}»`);
      return { id: it.id || slug(name), name, price: Math.round(price) };
    });
    return { file, title: d.title, page: d.page, order: Number(d.order) || 99, items, also: d.also ?? [] };
  })
  .sort((a, b) => a.order - b.order);

const byId = new Map<string, PriceItem>();
for (const s of priceSections) {
  for (const it of s.items) {
    if (byId.has(it.id)) throw new Error(`Цены: «${it.name}» встречается дважды (${s.file}). Оставьте одну строку.`);
    byId.set(it.id, it);
  }
}

/** Everything in one /ceny/ section, including items that live in another section. */
export const sectionItems = (s: PriceSection): PriceItem[] => [...s.items, ...s.also.map((id) => byId.get(id)).filter((x) => x !== undefined)];

/** The section shown on a /ceny/ page. */
export const sectionFor = (page: string) => priceSections.find((s) => s.page === page);

/** Rows from a service or doctor page, with the current names and prices. Rows
 *  whose price was removed from the list are dropped. */
export const currentPrices = (rows: readonly { name: string; price?: number }[], list: Map<string, PriceItem> = byId): PriceItem[] =>
  [...new Map(rows.map((r) => list.get(slug(r.name))).filter((x) => x !== undefined).map((x) => [x.id, x])).values()];

// The Kansk list, for the main site's pages about doctors who see patients
// only in Kansk.
const kanskById = new Map<string, PriceItem>();
for (const [path, raw] of Object.entries(all)) {
  if (!path.includes('/prices-kansk/')) continue;
  for (const it of (parse(raw) ?? {}).items ?? []) {
    const name = String(it.name ?? '').trim();
    if (name && Number(it.price) > 0) kanskById.set(it.id || slug(name), { id: it.id || slug(name), name, price: Math.round(Number(it.price)) });
  }
}
/** Prices for a doctor: the Kansk list for one who sees patients only in Kansk. */
export const doctorPrices = (rows: readonly { name: string; price?: number }[], clinics: readonly string[]): PriceItem[] =>
  currentPrices(rows, clinics.length > 0 && clinics.every((c) => c === 'kansk') ? kanskById : byId);
