// Facts used on every page. Change them here once and every page updates.

export const phones = {
  main: { display: '+7 (391) 220-03-03', tel: '+73912200303' },
  kansk: { display: '+7 (39161) 4-10-04', tel: '+73916141004' },
};

// Ratings on review sites, per clinic. The numbers are copied by hand from
// each site (they have no free way to read them automatically), so update
// them and ratingsChecked together. A rating left out shows as a plain link.
export type Platform = '2gis' | 'prodoctorov' | 'yandex';
export const platformName: Record<Platform, string> = { '2gis': '2ГИС', prodoctorov: 'ПроДокторов', yandex: 'Яндекс Карты' };
export interface Rating { platform: Platform; url: string; rating?: number; count?: number; countWord?: 'оценка' | 'отзыв' }
export const ratingsChecked = '2026-11-10';

// Clinic contacts, hours and ratings: edited at /admin/ («Клиники и контакты»),
// stored in clinics.json. What isn't editable there (map position, opening
// date) stays here.
import clinicData from './clinics.json';
export type ClinicPhone = { display: string; tel: string; label: string };
const telOf = (display: string) => {
  let d = display.replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('8')) d = '7' + d.slice(1);
  if (d.length === 10) d = '7' + d;
  return '+' + d;
};
const fixed = {
  kurchatova: { opened: '2011-11-22', coords: [56.017388, 92.775829] as [number, number] },
  instrumentalnaya: { opened: '2011-11-22', coords: [56.017498, 92.97126] as [number, number] },
  kansk: { opened: '2015-11-19', coords: [56.205636, 95.702387] as [number, number] },
};
const countWord = { '2gis': 'оценка', prodoctorov: 'отзыв' } as Record<string, 'оценка' | 'отзыв'>;
function clinic(key: keyof typeof fixed) {
  const c = clinicData[key];
  const list: ClinicPhone[] = c.phones.filter((p) => p.number?.trim()).map((p) => ({ display: p.number.trim(), tel: telOf(p.number), label: p.label ?? '' }));
  // The clinic's main number (menus, footer, booking page): the one marked «Основной», or the first
  const main = list[c.phones.findIndex((p) => p.main)] ?? list[0];
  return {
    ...c,
    ...fixed[key],
    phone: main,
    phones: list,
    ratings: c.ratings.map((r) => ({ ...r, countWord: countWord[r.platform] })) as Rating[],
  };
}
export const clinics = {
  kurchatova: clinic('kurchatova'),
  instrumentalnaya: clinic('instrumentalnaya'),
  kansk: clinic('kansk'),
};

export type ClinicKey = keyof typeof clinics;

/** A clinic's address with its city, «г. Канск, ул. Урицкого, 8», so a patient
 * always sees which city a doctor or clinic is in. */
export const fullAddress = (k: ClinicKey) => `г. ${clinics[k].city}, ${clinics[k].address}`;

// Each clinic's own page.
export const clinicPage: Record<ClinicKey, string> = {
  kurchatova: '/contacts/klinika-na-kurchatova/',
  instrumentalnaya: '/contacts/klinika-na-instrumentalnoy/',
  kansk: '/contacts/klinika-v-kanske/',
};

// The company opened its first clinics on this day (both Krasnoyarsk clinics).
export const founded = '2011-11-22';

// Awards shown on the home page and on the clinic's page. Real ones only.
export const awards: { title: string; by: string; years: string; clinic?: ClinicKey; url?: string }[] = [
  { title: '«Лучший медицинский центр Ленинского района»', by: '2ГИС', years: '2026', clinic: 'instrumentalnaya', url: '/news/my-stali-pobeditelem-premii-2gis-luchshiy-tsentr-leninskogo-rayona-/' },
  { title: 'Пачема Л. С., нейрохирург Красноярского края', by: 'Премия ПроДокторов', years: '2025', url: '/news/neyrokhirurg-krasnoyarskogo-kraya-2025-g-pachema-liliya-sergeevna/' },
];

// The clinic's social pages, linked in the header, menu and footer.
export const social = [
  { key: 'vk', label: 'ВКонтакте', url: 'https://vk.com/medunion' },
  { key: 'telegram', label: 'Telegram', url: 'https://t.me/medunion24' },
] as const;

// Reviews: the list of reviews, and the separate page with the form.
export const reviewsPage = '/ostavit-otzyv-o-nashej-rabote/';
export const reviewFormPage = '/ostavit-otzyv-o-nashej-rabote/napisat/';
// The review form on that page sends to our server (POST /api/reviews), which
// passes it to Bitrix24 as a lead (B24_WEBHOOK in /etc/medunion-api.env).
// The review platforms (2ГИС, ПроДокторов, Яндекс Карты) stay in the side panel.
// false: the page shows only the platforms (paused 26.11.2026; turn on once B24_WEBHOOK is set on the server).
export const reviewFormOn = false;

// Legal details shown in the footer. Copied from the "Сведения о медицинской
// организации" page of the old site; check against the current license.
// 152-ФЗ: the visitor's consent (a separate document since 1.09.2025) and how
// the site uses cookies. Both pages are src/pages/*.astro.
export const consentPage = '/soglasie-na-obrabotku-personalnyh-dannyh/';
export const cookiePage = '/politika-cookie/';

export const legal = {
  name: 'ООО «МЕДЮНИОН»',
  inn: '2464239120',
  license: 'Лицензия № ЛО-41-01019-24/00359549 от 02.09.2019, выдана Министерством здравоохранения Красноярского края',
  address: '660062, г. Красноярск, ул. Курчатова, 17, стр. 15',
};

// Third-party services embedded in the site. These ids are copied from the
// current Bitrix site, so bookings, CRM leads and statistics keep flowing to
// the same accounts after the switch.
export const integrations = {
  metrikaId: 108194831,
  bitrix24: {
    callTracker: 'https://cdn-ru.bitrix24.ru/b37371128/crm/tag/call.tracker.js',
    // The floating chat and callback button: off (26.11.2026). Empty string = off;
    // to bring it back: 'https://cdn-ru.bitrix24.ru/b37371128/crm/site_button/loader_2_9x00z3.js'
    siteButton: '',
  },
  // Off: the Bitrix24 chat button covers this (two chat buttons cover the page).
  // The old site's widget id, to bring it back: 'b4486417-63a6-4218-89b2-8db8a6f40779'
  dailyGrowWidgetId: '',
  // Callibri call tracking: shows each visitor a tracking phone number so calls
  // can be matched to the ad they came from (numbers are set in Callibri's
  // account, Настройки → МультиТрекинг → Подмена). Empty string switches it off.
  // Only call tracking is meant to be used: no Callibri chat or popups (the
  // Bitrix24 button does that) and no form interceptor (it would also send the
  // booking form's patient data to Callibri).
  callibri: 'https://cdn.callibri.ru/callibri.js',
  // Top.Mail.Ru (VK) counter, used for VK ads. Same id as on the old site.
  topMailRuId: '3628693',
  // Yandex Webmaster ownership checks, copied from the old site's <head>.
  // Without them Webmaster loses access to the site after the switch.
  yandexVerification: ['2de5787671f114c1', '53385810d7a8cf62'],
};

// Our own small server on the VPS, next to the site (nginx sends /api/ to it).
// It talks to the МИС «Ариадна» and receives reviews; the МИС login lives
// only in its settings on the server. Contract: docs/server-api.md
export const apiBase = '/api';
// Doctor pages: the "Расписание и запись" block with free times from the МИС.
// Off until the МИС is connected (docs/mis-api.md); then set to true.
export const showSchedule = false;

// Every "Записаться" button leads here.
export const bookingPage = '/appointment/';
// The online booking form on /appointment/ (МИС through our server,
// deploy/api/server.mjs). Off until it has been tested on the server;
// while off, that page books by phone.
export const bookingFormOn = false;

// The page behind the QR code on the clinic's business cards (src/pages/[card].astro).
// PRINTED ON PAPER: never change or delete `path`. What the buttons open can
// change at any time, and the cards stay right.
export const cardPage = {
  path: '/card/',
  // «Записаться»: the home page for now. When online booking opens, put its address here.
  booking: '/',
  vk: 'https://vk.ru/medunion',
  // The clinic's booking number in MAX. MAX has no link made from a phone number,
  // so its own link (https://max.ru/u/...) has to be copied in the app on that
  // phone. While it is empty, the button shows the number and copies it.
  max: { link: '', phone: { display: '8 (905) 976-27-10', copy: '+79059762710' } },
};

// Analytics, call tracking and chat only load on the real site.
// Preview builds stay silent so test visits don't pollute Metrica.
export const isProduction = import.meta.env.PUBLIC_SITE_ENV === 'production';
