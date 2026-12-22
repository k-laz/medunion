// Articles linked from service pages, the way a good clinic site does it:
// a word in the service's description becomes a link to the article on it,
// and the articles about the service that its text doesn't mention are
// listed under the description («Статьи по теме»).
//
// Each article:
//   url    its address
//   terms  words that, found in a service's description, link to it.
//          "~" stands for any word ending, so "липом~" matches «липома»,
//          «липомы», «липомой». Case doesn't matter. Only the first match on a
//          page becomes a link.
//   only   true: link those words only on the pages in `pages` (for words
//          that are too common to link everywhere)
//   pages  service pages the article is about. A page ending in "*" also
//          covers the pages inside it. These pages list the article under
//          their description if the text didn't already link to it.
//
// Used by scripts/link-articles.mjs (the inline links, at build) and
// src/templates/ServicePage.astro (the list). An article hidden at /admin/
// is skipped by both. The «Как подготовиться» links at the top of a page
// stay in src/data/service-extras.ts.

const C = '/uslugi/centr/';
const D = '/uslugi/diagnostika/';
const UZI = '/uslugi/diagnostika/ultrazvukovaya-diagnostika/';
const P = '/uslugi/pediatriya1/';

/** @type {{ url: string; terms?: string[]; only?: boolean; pages?: string[] }[]} */
export const serviceArticleLinks = [
  // Аллергология и пульмонология
  { url: '/articles/allergologiya-i-pulmonologiya/pollinoz/', terms: ['поллиноз~', 'сенн~ лихорадк~'], pages: [`${C}allergologiya-immunologiya/*`, `${P}priem-detskogo-allergologa-immunologa/`] },
  { url: '/articles/allergologiya-i-pulmonologiya/ukus-komara-moshki-ili-pchely-kogda-allergicheskaya-reaktsiya-opasna/', terms: ['укус~ насеком~', 'укус~ пчел~'], pages: [`${C}allergologiya-immunologiya/*`] },
  { url: '/articles/lechebnoe-delo/9-prichin-obratitsya-k-pulmonologu/', terms: ['пульмонолог~'], pages: [`${C}terapiya/`] },

  // Гинекология
  { url: '/articles/ginekologiya/atroficheskiy-kolpit/', terms: ['атрофическ~ кольпит~', 'кольпит~'], pages: [`${C}ginekologiya/*`] },
  { url: '/articles/ginekologiya/bakterialnyy-vaginoz-simptomy-diagnostika-i-lechenie/', terms: ['бактериальн~ вагиноз~', 'вагиноз~'], pages: [`${C}ginekologiya/*`] },
  { url: '/articles/ginekologiya/bakterialnyy-vaginoz-i-kandidoz-molochnitsa-otlichiya-v-chem-raznitsa/', pages: [`${C}ginekologiya/analizy_u_ginekologa/`] },
  { url: '/articles/ginekologiya/molochnitsa-ili-vaginalnyy-kandidoz/', terms: ['молочниц~', 'кандидоз~'], pages: [`${C}ginekologiya/*`] },
  { url: '/articles/ginekologiya/sindrom-polikistoznykh-yaichnikov-spkya-/', terms: ['поликистоз~ яичник~', 'СПКЯ'], pages: [`${C}ginekologiya/*`, `${C}endokrinologiya/*`] },
  { url: '/articles/ginekologiya/delikatnye-voprosy-esteticheskoy-ginekologii/', terms: ['эстетическ~ гинеколог~', 'интимн~ пластик~'], pages: [`${C}ginekologiya/esteticheskaya-ginekologiya/`] },
  { url: '/articles/ginekologiya/ginekolog-dlya-podrostka/', terms: ['подростков~ гинеколог~'], pages: [`${P}podrostkovaya-ginekologiya/`, `${P}detskiy-vrach-ginekolog/`] },
  { url: '/articles/ginekologiya/ginekologicheskaya-pomoshch-devochkam/', terms: ['детск~ гинеколог~'], pages: [`${P}detskiy-vrach-ginekolog/`, `${P}podrostkovaya-ginekologiya/`] },

  // Кардиология
  { url: '/articles/kardiologiya/budushchee-nashikh-sosudov-faktory-riska/', terms: ['атеросклероз~', 'факторы? риска'], only: true, pages: [`${C}kardiologiya/*`] },
  { url: '/articles/uzi-diagnostika/uzi-serdtsa-ekhokardiografiya-chto-pokazyvaet-i-chem-otlichaetsya-ot-ekg/', terms: ['эхокардиограф~', 'ЭхоКГ', 'ЭХО[- ]?сердца', 'ЭХО[- ]?КГ', 'УЗИ сердца'], pages: [`${UZI}ekho-serdtsa/`, `${P}ekho-serdtsa-detyam/`, `${C}kardiologiya/*`, '/uslugi/proczedurnyj-kabinet/ekg-ekg-s-nagruzkoy/'] },

  // Хирургия
  { url: '/articles/khirurgiya/furunkul-simptomy-i-lechenie-u-khirurga-v-krasnoyarske/', terms: ['фурункул~'], pages: [`${C}khirurgiya/*`] },
  { url: '/articles/khirurgiya/infitsirovannaya-rana-priznaki-infektsii-obrabotka-i-lechenie/', terms: ['инфицированн~ ран~', 'нагноени~ ран~'], pages: [`${C}khirurgiya/perevyazka-ran-v-krasnoyarske-obrabotka-ran-i-perevyazka-u-khirurga/`, `${C}khirurgiya/vskrytie-abstsessa-i-obrabotka-gnoynoy-rany/`] },
  { url: '/articles/khirurgiya/lipoma-zhirovik-simptomy-i-lechenie/', terms: ['липом~', 'жировик~'], only: true, pages: [`${C}khirurgiya/*`] },
  { url: '/articles/khirurgiya/posleoperatsionnaya-gematoma-simptomy-i-kogda-nuzhen-khirurg/', terms: ['послеоперационн~ гематом~', 'гематом~'], only: true, pages: [`${C}khirurgiya/*`] },
  { url: '/articles/khirurgiya/shishka-pod-myshkoy-prichiny-i-k-kakomu-vrachu-obrashchatsya/', terms: ['шишк~ под мышк~', 'гидраденит~'], pages: [`${C}khirurgiya/priem-khirurga-v-krasnoyarske/`] },
  { url: '/articles/khirurgiya/snyatie-shvov-posle-operatsii-sroki-i-osobennosti/', terms: ['сняти~ швов', 'снять швы'], pages: [`${C}khirurgiya/*`] },
  { url: '/articles/uzi-diagnostika/uzi-myagkikh-tkaney-obsledovanie-uplotneniy-i-obrazovaniy-pod-kozhey/', terms: ['УЗИ мягких тканей'], pages: [`${C}khirurgiya/priem-khirurga-v-krasnoyarske/`, `${C}khirurgiya/udalenie-inorodnogo-tela-iz-myagkikh-tkaney-priem-khirurga/`] },

  // Терапия, дерматология, онкология
  { url: '/articles/lechebnoe-delo/pora-pozabotitsya-o-svoyem-zdorove/', terms: ['полн~ обследовани~ организма', 'чек-?ап~'], pages: [`${C}terapiya/`] },
  { url: '/articles/lechebnoe-delo/v-kakikh-sluchaya-neobkhodimo-obratitsya-k-dermatovenerologu-udalenie-rodinok/', terms: ['удалени~ родин~', 'родинк~', 'невус~'], pages: [`${P}priem-detskogo-dermatovenerologa/`] },
  { url: '/articles/onkologiya-i-mammologiya/chto-nuzhno-znat-o-rake-kozhi-i-solntse/', terms: ['рак~ кожи', 'меланом~'], pages: [`${C}onkologiya-i-mammologiya/*`] },
  { url: '/articles/onkologiya-i-mammologiya/rak-ne-bolit-o-tom-kak-vazhno-prokhodit-obsledovanie-dazhe-esli-simptomov-net/', terms: ['онкоскрининг~'], pages: [`${C}onkologiya-i-mammologiya/*`, `${D}mrt-1-5-tesla/mrt-vsego-tela-onkoskrining-/`] },
  { url: '/articles/onkologiya-i-mammologiya/tekhnika-samoobsledovaniya-molochnykh-zhelez/', terms: ['самообследовани~'], pages: [`${C}onkologiya-i-mammologiya/*`] },
  { url: '/articles/uzi-diagnostika/uzi-molochnykh-zhelyez-kogda-naznachayut-i-kak-podgotovitsya/', terms: ['УЗИ молочн~ желе?ё?з~', 'УЗИ груди'], pages: [`${C}onkologiya-i-mammologiya/*`] },

  // Неврология, позвоночник
  { url: '/articles/nevrologiya/golovokruzheniya-kak-vylechit-i-k-kakomu-vrachu-neobkhodimo-obratitsya-chtoby-priyem-byl-effektivnym/', terms: ['головокружени~'], only: true, pages: [`${C}nevrologiya/*`, `${P}priyem-detskogo-nevrologa/`, '/uslugi/vyezd-vracha-na-dom/vyezd-nevrologa-na-dom/', `${C}kardiologiya/*`, `${D}mrt/mrt-golovnogo-mozga/`, `${D}mrt/mrt-golovy/`, `${D}mrt-1-5-tesla/mrt-golovnogo-mozga-1-5/`, `${D}mrt/mrt-sosudov-shei/`, `${D}mrt/mrt-shei-sheynogo-otdela-pozvonochnika/`, `${D}funktsionalnaya-diagnostika/eeg-elektroentsefalografiya-elektroentsefalogramma/`] },
  { url: '/articles/nevrologiya/osteokhondroz/', terms: ['остеохондроз~'], pages: [`${C}nevrologiya/*`] },
  { url: '/articles/luchevaya-diagnostika/bolit-spina-rentgen-kt-ili-mrt-kakoe-obsledovanie-vybrat/', terms: ['бол~ в спине', 'болит спина', 'бол~ в пояснице'], only: true, pages: [`${C}nevrologiya/*`, '/uslugi/vyezd-vracha-na-dom/vyezd-nevrologa-na-dom/', '/uslugi/klinika-blokady-boli/*', `${C}travmatologiya-i-ortopediya/priem-vracha-travmatologa-ortopeda/`, `${P}detskiy-travmatolog-ortoped/`, `${D}mrt/mrt-poyasnichnogo-otdela-pozvonochnika/`, `${D}mrt/mrt-pozvonochnika/`, `${D}mrt/mrt-poyasnichnogo-otdela-pozvonochnika/`, `${D}mrt-1-5-tesla/mrt-poyasnichno-kresttsovogo-otdela-pozvonochnika-1-5/`, `${D}mrt-1-5-tesla/mrt-grudnogo-otdela-pozvonochnika/`, `${D}rentgen/rentgen-pozvonochnika/`, `${D}mskt/kt-pozvonochnika/`, '/uslugi/klinika-blokady-boli/paravertebralnaya-blokada-pozvonochnika-pko-lechenie-boli-v-spine/'] },
  { url: '/articles/uzi-diagnostika/uzi-perifericheskikh-nervov-pri-onemenii-i-boli/', terms: ['УЗИ (периферическ~ )?нерв~'], pages: [`${C}nevrologiya/*`, '/uslugi/klinika-blokady-boli/*'] },
  { url: '/articles/uzi-diagnostika/uzi-sosudov-shei-chto-takoe-dupleksnoe-skanirovanie-btsa/', terms: ['УЗИ сосудов шеи', 'дуплексн~ сканировани~ БЦА', 'БЦА'], pages: [`${C}nevrologiya/*`, `${D}mrt/mrt-sosudov-shei/`] },

  // Лучевая диагностика
  { url: '/articles/luchevaya-diagnostika/flyuorografiya-i-rentgen-lyegkikh-v-chyem-raznitsa-i-chto-vybrat/', terms: ['флюорограф~'], pages: [`${D}rentgen/rentgen-lyegkikh/`, `${P}detskiy-rentgen-rebenku/rentgen-lyegkikh-rebyenku/`, `${P}detskiy-rentgen-rebenku/rentgen-grudnoy-kletki-rebenku/`] },
  { url: '/articles/voprosy-vrachu/raznitsa-mezhdu-mrt-i-rentgenom/', pages: [`${D}mrt/*`, `${D}mrt-1-5-tesla/*`, `${D}rentgen/*`, `${D}mskt/`, `${P}mrt-detyam/`, `${P}detskiy-rentgen-rebenku/`] },

  // ЛОР
  { url: '/articles/otorinolaringologiya/lechenie-tonzillita-/', terms: ['тонзиллит~'], pages: [`${C}lor-otolaringologiya/*`, `${P}priyem-detskogo-otorinolaringologa-/`] },
  { url: '/articles/otorinolaringologiya/detskie-lor-zabolevaniya/', terms: ['детск~ ЛОР[‑-]заболевани~', 'аденоид~'], pages: [`${P}priyem-detskogo-otorinolaringologa-/`] },
  { url: '/articles/otorinolaringologiya/endoskopiya-nosa-i-nosoglotki-detyam/', terms: ['эндоскопи~ (носа|носоглотки|ЛОР[‑-]органов)'], pages: [`${P}priyem-detskogo-otorinolaringologa-/`, `${C}lor-otolaringologiya/priyem-vracha-otorinolaringologa-priyem-lora/`] },
  { url: '/articles/otorinolaringologiya/rentgen-diagnostika-v-otorinolaringologii/', terms: ['рентген~ (околоносов~|придаточн~|носов~) пазух~'], pages: [`${D}rentgen/rentgen-nosovykh-pazukh/`, `${C}lor-otolaringologiya/*`] },

  // Педиатрия
  { url: '/articles/pediatriya/allergicheskiy-rinit-u-detey/', terms: ['аллергическ~ ринит~'], pages: [`${P}priem-detskogo-allergologa-immunologa/`, `${P}priyem-detskogo-otorinolaringologa-/`] },
  { url: '/articles/pediatriya/detskie-spravki-bez-dolgikh-ocheredey-i-lishnikh-perezhivaniy/', terms: ['справк~'], only: true, pages: [`${P}vydacha-spravok-/`] },
  { url: '/articles/pediatriya/displaziya-tazobedrennykh-sustavov-u-detey/', terms: ['дисплази~ тазобедренн~ сустав~', 'дисплази~ ТБС'], pages: [`${P}detskiy-travmatolog-ortoped/`, `${P}uzi-detyam/`] },
  { url: '/articles/pediatriya/kogda-malysh-nachinaet-fiksirovat-vzglyad-/', pages: [`${P}priyem-vrache-pediatra/`] },
  { url: '/articles/pediatriya/narabotka-immuniteta-u-detey/', terms: ['иммунитет~'], only: true, pages: [`${P}priem-detskogo-allergologa-immunologa/`, '/uslugi/vyezd-vracha-na-dom/vyezd-immunologa-na-dom/'] },
  { url: '/articles/pediatriya/narushenie-osanki-u-rebenka/', terms: ['нарушени~ осанки', 'осанк~'], pages: [`${P}detskiy-travmatolog-ortoped/`, `${P}massazh-detyam/`, `${P}detskiy-rentgen-rebenku/rentgen-pozvonochnika-rebyenku/`] },
  { url: '/articles/pediatriya/neonatalnyy-skrining-/', terms: ['неонатальн~ скрининг~'], pages: [`${P}priem-vracha-neonatologa-/`] },
  { url: '/articles/pediatriya/vrach-neonatolog-kogda-obrashchatsya-/', terms: ['неонатолог~'], only: true, pages: [`${P}priem-vracha-neonatologa-/`] },
  { url: '/articles/pediatriya/patronazh-novorozhdennykh/', terms: ['патронаж~'], pages: [`${P}priem-vracha-neonatologa-/`, `${P}priyem-vrache-pediatra/`] },
  { url: '/articles/pediatriya/neyrosonografiya-detyam-v-medyunion/', terms: ['нейросонограф~', 'НСГ'], pages: [`${UZI}neyrosonografiya-dlya-detey-/`, `${P}uzi-detyam/`, `${P}priyem-detskogo-nevrologa/`] },
  { url: '/articles/pediatriya/orvi-u-detey-simptomatika-lechenie-osobennosti/', terms: ['ОРВИ'], only: true, pages: [`${P}priyem-vrache-pediatra/`, '/uslugi/vyezd-vracha-na-dom/vyezd-pediatra-na-dom-/'] },
  { url: '/articles/pediatriya/orvi-u-rebyenka-kak-otlichit-virusnuyu-infektsiyu-ot-bakterialnoy/', terms: ['бактериальн~ инфекци~'], only: true, pages: [`${P}priyem-vrache-pediatra/`, '/uslugi/vyezd-vracha-na-dom/vyezd-pediatra-na-dom-/'] },
  { url: '/articles/pediatriya/pochemu-kashel-u-rebenka-ostaetsya-nadolgo-i-kak-s-etim-byt/', terms: ['кашел~', 'кашл~'], only: true, pages: [`${P}priyem-vrache-pediatra/`, '/uslugi/vyezd-vracha-na-dom/vyezd-pediatra-na-dom-/', `${P}priyem-detskogo-otorinolaringologa-/`] },
  { url: '/articles/pediatriya/priem-vracha-pediatra-i-uzkikh-spetsialistov-dlya-detey/', pages: [P, `${P}priyem-vrache-pediatra/`] },
  { url: '/articles/pediatriya/rakhit-u-detey-segodnya-vitamin-d-simptomy-i-profilaktika/', terms: ['рахит~'], pages: [`${P}priyem-vrache-pediatra/`, `${P}priem-vracha-neonatologa-/`] },
  { url: '/articles/pediatriya/spirografiya-dlya-detey/', terms: ['спирограф~', 'спирометри~'], pages: [`${P}priem-detskogo-allergologa-immunologa/`, `${D}funktsionalnaya-diagnostika/`] },

  // Гастроэнтерология, проктология
  { url: '/articles/podgotovki-k-analizam-i-issledovaniyam/podgotovka-k-gastroskopii-fgs/', terms: ['гастроскопи~'], pages: [`${C}gastroenterologiya/*`] },
  { url: '/articles/uzi-diagnostika/uzi-bryushnoy-polosti-v-krasnoyarske-podgotovka-i-chto-vkhodit-medyunion/', terms: ['УЗИ (органов )?брюшной полости'], pages: [`${UZI}uzi-organov-brushnoy-polosti/`, `${C}gastroenterologiya/*`] },
  { url: '/articles/proktologiya/pervye-priznaki-gemorroya-kak-raspoznat-i-kogda-idti-k-proktologu/', terms: ['геморро~'], pages: [`${C}proktologiya/*`] },
  { url: '/articles/proktologiya/sindrom-razdrazhyennogo-kishechnika-srk-s-anorektalnymi-zhalobami/', terms: ['синдром~ раздраж[её]нн~ кишечника', 'СРК'], pages: [`${C}proktologiya/*`, `${C}gastroenterologiya/*`] },
  { url: '/articles/proktologiya/zabolevaniya-v-proktologii-/', pages: [`${C}proktologiya/*`] },

  // Урология, нефрология
  { url: '/articles/urologiya-/varikotsele-simptomy-diagnostika-i-lechenie-v-krasnoyarske/', terms: ['варикоцеле'], pages: [`${C}urologiya/*`, `${UZI}uzi-moshonki-v-krasnoyarske/`, `${P}priyem-detskogo-vracha-urologa/`] },
  { url: '/articles/uzi-diagnostika/uzi-pochek-i-mochevogo-puzyrya-podgotovka-provedenie-i-rezultaty/', terms: ['УЗИ почек', 'УЗИ мочевого пузыря'], pages: [`${UZI}ultrazvukovoe-issledovanie-mochevogo-puzyrya/`, `${UZI}ultrazvukovoe-issledovanie-mochevogo-puzyrya-s-opredeleniem-ostatochnoy-mochi/`, `${C}urologiya/*`, `${C}nefrologiya/`] },

  // УЗИ: сосуды, суставы, щитовидная железа, малый таз, лимфоузлы
  { url: '/articles/uzi-diagnostika/uzi-ven-nizhnikh-konechnostey-kak-prokhodit-obsledovanie-sosudov-nog/', terms: ['УЗИ вен~', 'УЗДС вен~'], pages: [`${UZI}uzi-ven-nizhnikh-konechnostey-s-tsdk-i-dupleksnym-skanirovaniem-ds/`] },
  { url: '/articles/uzi-diagnostika/uzi-arteriy-nog-chto-issleduyut-i-chem-ono-otlichaetsya-ot-uzi-ven/', terms: ['УЗИ артери~', 'артери~ нижних конечностей'], pages: [`${UZI}uzi-ven-nizhnikh-konechnostey-s-tsdk-i-dupleksnym-skanirovaniem-ds/`] },
  { url: '/articles/uzi-diagnostika/uzi-sustavov-kakie-voprosy-pomogaet-reshit-obsledovanie/', terms: ['УЗИ сустав~'], pages: [`${UZI}ultrasonografiya-sustavov/`, `${C}travmatologiya-i-ortopediya/priem-vracha-travmatologa-ortopeda/`] },
  { url: '/articles/travmotologiya/patologiya-kolennogo-sustava-travmy-i-zabolevaniya/', terms: ['коленн~ сустав~'], only: true, pages: [`${C}travmatologiya-i-ortopediya/*`, `${D}mrt/mrt-kolennogo-sustava/`, `${D}rentgen/rentgen-kolena/`, `${D}mskt/kt-kolennogo-sustava/`] },
  { url: '/articles/uzi-diagnostika/uzi-shchitovidnoy-zhelezy-chto-pokazyvaet-issledovanie-i-kogda-ego-naznachayut/', terms: ['УЗИ щитовидной железы'], pages: [`${C}endokrinologiya/*`] },
  { url: '/articles/voprosy-vrachu/otkuda-vzyalsya-uzel-v-shchitovidnoy-zheleze-i-opasno-li-eto/', terms: ['узл~ щитовидной железы', 'узел~ в щитовидной железе', 'узлов~ зоб~'], pages: [`${C}endokrinologiya/*`] },
  { url: '/articles/uzi-diagnostika/uzi-malogo-taza-u-zhenshchin-sposoby-provedeniya-i-vybor-dnya-tsikla/', terms: ['УЗИ (органов )?малого таза'], pages: [`${UZI}ultrazvukovoe-issledovanie-organov-malogo-taza-kompleksnoe-transvaginalnoe-i-transabdominalnoe/`, `${C}ginekologiya/priyem-vracha-ginekologa-ginekologa-endokrinologa/`] },
  { url: '/articles/uzi-diagnostika/uzi-limfouzlov-kogda-naznachayut-i-chto-otsenivaet-vrach/', terms: ['УЗИ лимфо~'], pages: [`${C}onkologiya-i-mammologiya/priyem-onkologa-mammologa/`] },
  { url: '/articles/lechebnoe-delo/elastografiya-sdvigovoy-volnoy/', terms: ['эластограф~'], pages: [`${UZI}elastografiya-pecheni/`, `${C}gastroenterologiya/*`] },

  // Массаж
  { url: '/articles/poleznye-sovety/massazh-i-ego-poleznye-svoystva/', pages: [`${C}massazh/`, `${P}massazh-detyam/`] },
];

// Not linked: «Аптечка путешественника» and «Режим черного неба» fit no service page.

const L = '\\p{L}*';
/** A term as a regular expression; "~" is any word ending. */
export const termRegex = (t) => new RegExp(`(?<![\\p{L}\\d])${t.replaceAll('~', L)}(?![\\p{L}\\d])`, 'iu');

/** Does `pattern` (from `pages`) cover the page at `url`? */
export const covers = (pattern, url) => (pattern.endsWith('*') ? url.startsWith(pattern.slice(0, -1)) : url === pattern);
