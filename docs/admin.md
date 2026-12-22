# Site editor (/admin/)

Clinic staff change prices, home page banners, doctors, articles, news and
offers at **https://medunion.group/admin/** (until the
domain switch: https://k-laz.github.io/medunion/admin/). Each save is a commit
to `main`; the deploy workflow rebuilds the site and the new price is live in
1 to 2 minutes, on every page that shows that service.

## How it works

- All prices live in `src/data/prices/*.yml`, one file per `/ceny/` section.
  Service and doctor pages only name their prices; the number shown always
  comes from these files (`src/lib/prices.ts`).
- An item listed in two sections (e.g. ЭКГ in Функциональная диагностика and
  Кардиология) is stored once; the other section lists its id under `also`.
- Deleting a row in the editor removes that price from every page.
- A row with no name, or a price that is not a positive number, stops the
  build with a message in Russian; the live site keeps the previous version
  and GitHub e-mails the repository owner about the failed run.
- The editor is Sveltia CMS, kept in `public/admin/` with its translations and
  fonts (no outside CDN). Update it with `bash scripts/update-admin.sh <version>`.
  Settings: `public/admin/config.template.yml`; `scripts/admin-config.mjs` writes
  `public/admin/config.yml` from it before each build, filling the drop-downs
  (price names, doctors, service sections) from the site's files. Editable:
  prices, services, doctors, offers (each per city), home page banners, articles, news.

## Doctors, articles, news, offers

- They are Markdown files in `src/content/` (Kansk: `src/content-kansk/`; Kansk
  has its own doctors and offers, articles and news are shared from `src/content/`).
- Every editor commit is marked `[админка]`. The old-site converter
  (`npm run convert`) puts such files back as they were after it runs, so a later
  copy of the old site never overwrites what staff changed here. A hand edit to an
  imported file is kept the same way if its commit message has `[вручную]`.
- New entries are saved at the top of their folder with a Cyrillic file name. The
  page address comes from that name (`/vrachi/vrachi-medyunion/<name>/`,
  `/articles/<topic>/<name>/`, `/news/<name>/`, `/sales/<name>/`) and does not change
  when the heading is edited. Empty Yandex title and description are made from the
  name or heading and the text (`editable` in `src/content.config.ts`).
- «Скрыть с сайта» (`hidden: true`) leaves the page out and
  `scripts/hidden-redirects.mjs` redirects its address to the section above it.
  Deleting works too: an address that was live on the old site and has no page
  any more is redirected the same way (`--old import/report.csv`), and the
  converter does not bring a page deleted at /admin/ back.
- A new service needs «Раздел»; without it the build skips it (with a warning).
  In the editor's folder tree new entries sit at the top level, whatever section
  their page is in.
- Doctor photos uploaded here go to `src/assets/doctors/` and are cut to 640x800
  from the top at build. Every doctor's photo is in their «Фото» field, including
  those cropped to the face by hand, so the editor shows what the site shows. An
  empty field means no photo: the site shows the doctor's initials.
- A doctor's prices are only service names; the price shown comes from the price list.
- Offers carry their card details (group, summary, badge, short title, links to
  services); an offer shows on the service pages it links to.

## Access (owner)

Sign-in is with a GitHub access token; there is no password of our own.

1. GitHub, Settings, Developer settings, Personal access tokens, **Fine-grained tokens**, Generate new token.
2. Name: `Медюнион цены`. Expiration: 1 year (put a reminder in the calendar).
3. Repository access: **Only select repositories**, `k-laz/medunion`.
4. Permissions, Repository permissions: **Contents: Read and write**. Nothing else.
5. Give the token to the person at the clinic in person or through a password
   manager, not by plain e-mail or chat. Treat it like a password.

To cut access: delete the token on the same GitHub page and make a new one.
Every change is in the repository history (commit message «…: изменено … [админка]»),
and any change can be undone by reverting that commit.

## Инструкция для клиники

1. Откройте **medunion.group/admin/** в Chrome, Яндекс Браузере или Edge.
2. В первый раз нажмите **«Войти с помощью токена доступа»** и вставьте токен,
   который вам передали. Браузер запомнит вход.
3. Слева выберите **«Цены»**, затем раздел (например, «Рентген»).
4. Найдите услугу в списке и нажмите на неё. Измените цену (только число, без «₽» и пробелов).
5. Нажмите **«Сохранить»** вверху справа.
6. Через 1–2 минуты новая цена появится на сайте: в прайсе, на странице услуги и на странице врача.

Чтобы добавить услугу, нажмите «Добавить услугу» внизу раздела. Чтобы убрать
услугу с сайта, удалите строку. Если новая цена не появилась через 5 минут,
сообщите Кириллу.

## Услуги

«Услуги Красноярск» и «Услуги Канск» в /admin/.

- **Новая услуга**: «Новая услуга», название, **раздел** (где будет страница, например
  «Ультразвуковая диагностика»), описание. Цены выбираются из прайса, врачи из списка.
  Адрес страницы и тексты для Яндекса сайт сделает сам; услуга появится в своём разделе.
- **Цены на странице**: строки прайса. Цена подставится сама и будет меняться вместе с прайсом.
  Новая строка прайса появляется в этом списке через 1–2 минуты после того, как её добавили в «Цены».
- **Врачи**: новый врач появляется в списке через 1–2 минуты после того, как его сохранили.
- **Раздел** обязателен для новой услуги. В списке слева новая услуга лежит в самом верху,
  а не в папке раздела: так и должно быть, на сайте она будет внутри выбранного раздела.
- **Убрать услугу**: «Скрыть с сайта» или «Удалить». Адрес старой страницы будет вести в раздел выше.
- **Порядок на странице услуги**: услуги раздела (если есть, сразу под заголовком;
  у раздела со своими ценами плитки короткие), цены, врачи, описание, вопросы. Больше четырёх врачей
  сворачиваются под «Показать всех врачей». Под описанием блок записи с ценой «от».
- **Ссылки на статьи**: первое упоминание темы в описании (например «поллиноз»,
  «УЗИ щитовидной железы») само становится ссылкой на нашу статью, а остальные
  статьи об услуге видны под описанием («Статьи по теме»). Слова и страницы для
  каждой статьи задаются в `src/data/service-articles.mjs`; текст услуги менять не нужно.
  Статья, скрытая с сайта, из ссылок пропадает сама.

## Врачи

«Врачи» в /admin/: одна карточка на врача для обоих сайтов. Поле «Где принимает»
решает, на каких страницах клиник он есть; с отметкой «Канск» врач показывается и
на сайте Канска. Поле «Показывать в разделах врачей» решает, в каких разделах
страницы «Врачи» он есть. Кнопка «Фильтр» над списком показывает врачей одного
раздела или одной клиники.

- Найдите врача поиском вверху, откройте, поправьте и нажмите «Сохранить».
- **Фото**: вертикальное, лицо в верхней части. Сайт сам обрежет до нужного размера.
- **Приёмы врача из прайса**: название услуги точно как в прайсе. Цену писать не нужно,
  она берётся из прайса.
- **Новый врач**: «Новый врач», заполните ФИО, специальность, где принимает, разделы.
  Адрес страницы и тексты для Яндекса сайт сделает сам.
- **Врач ушёл**: откройте и включите «Скрыть с сайта». Страница пропадёт, а её адрес
  будет вести в список врачей. Удалять нельзя.

## Статьи и новости

Одни и те же на сайтах Красноярска и Канска. «Новая статья»: заголовок, тема, текст.
«Новая новость»: заголовок, дата, текст, по желанию «Картинка для карточки» (её видно на главной). Картинку в текст можно вставить кнопкой в
редакторе. Убрать с сайта: «Скрыть с сайта».

## Акции

«Акции Красноярск» и «Акции Канск». Кроме заголовка и условий:

- **Где показывать**: «Социальные скидки» (постоянные, по документу) или «Спецпредложения».
- **Коротко для карточки**: одна строка под заголовком на странице «Акции».
- **Скидка** («10%») или **Вместо скидки** («5 500 ₽»): крупно на карточке.
- **К каким услугам относится**: акция покажется и на этих страницах услуг.
- **Картинка для карточки**: афиша или фото для главной. Без неё на карточке крупно покажется скидка.

Акция закончилась: «Скрыть с сайта».

## Баннеры на главной

Раздел «Баннеры на главной» в /admin/. Баннеры стоят под первым экраном главной
страницы; если их несколько, посетитель листает их стрелками, сами они не крутятся.

**Баннер с картинкой** (как делает маркетинг):

1. «Новый баннер».
2. «Картинка для компьютера»: около 1920 × 640 пикселей, JPG или PNG.
3. «Картинка для телефона»: около 1080 × 1080. Без неё на телефоне покажется
   широкая картинка, и мелкий текст на ней будет не прочитать.
4. «Текст с картинки»: что на ней написано. Обязательно.
5. «Ссылка»: куда ведёт баннер.
6. Даты «Показывать с» и «Показывать до», порядок, «Сохранить».

**Текстовый баннер** (без картинки): заголовок, текст, надпись на кнопке и
ссылка; «Крупная надпись слева» по желанию («15 лет», «−20%»). «Оформление»:
яркий (белый текст на фирменном градиенте) или светлый. «Фото справа» по
желанию: врач, клиника, аппарат; показывается в круге, на телефоне скрыто.

Сайт пересобирается каждую ночь в 03:00 по Красноярску, поэтому баннер
появится утром в день «Показывать с» и пропадёт после дня «Показывать до».
Чтобы убрать баннер сразу, снимите «Показывать» и сохраните.
