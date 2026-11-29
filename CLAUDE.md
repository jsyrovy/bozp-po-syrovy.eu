# CLAUDE.md

Firemní web **SLUŽBY BOZP a PO s.r.o.** (https://bozp-po-syrovy.eu): jednostránkový statický web na GitHub Pages.
Bez frameworku a bez build kroku pro HTML/JS, sestavuje se jen CSS (Tailwind).

## Struktura

| Cesta | Obsah |
|---|---|
| `index.html` | celý web: hlavička (meta, Open Graph, JSON-LD), SVG sprite s ikonami, sekce, patička |
| `js/script.js` | mobilní menu, scrollování na sekce, zvýraznění aktivní sekce, animace sekcí, rok v patičce |
| `src/input.css` | vlastní styly (@font-face, ikony, gradienty, animace sekcí) + direktivy Tailwindu |
| `tailwind.config.js` | barvy webu: `primary`, `secondary`, `accent`, `dark` |
| `css/style.css` | **generovaný** výstup Tailwindu, není v gitu |
| `fonts/` | Open Sans (variabilní woff2, latin + latin-ext), licence `OFL.txt` |
| `img/`, `files/` | obrázky a dokumenty (osvědčení, výpis z OR, LEI certifikát) |
| `.github/workflows/pages.yml` | build CSS a nasazení na GitHub Pages |
| `CNAME`, `robots.txt`, `sitemap.xml` | doména a SEO soubory |

## Git a nasazení

- Vyvíjí se **přímo na `master`**, bez feature větví.
- **Nikdy nepushuj bez výslovného pokynu.** Push na `master` spustí workflow a web se rovnou nasadí.
- Co oprava, to jeden commit. Commit zprávy píšeme česky, **bez diakritiky**, krátce, např.
  `Oprava zalamovani menu na tabletu`.
- Workflow nahrává na web **jen vyjmenované soubory** (krok „Příprava souborů webu“ v `pages.yml`):
  `index.html CNAME robots.txt sitemap.xml css js img files fonts`.
  **Nový soubor nebo složku v kořeni repa, která má být na webu, je nutné do workflow doplnit.**
- V Settings → Pages je jako Source nastavené „GitHub Actions“.

## Build a lokální náhled

```sh
npm install                  # jednorázově (Tailwind CSS v3)
npm run build                # css/style.css (minifikovaný)
npm run watch                # průběžný build při úpravách
python3 -m http.server 8000  # náhled; bez buildu nebudou styly
```

- Tailwind scanuje `index.html` a `js/**/*.js`. Třídy skládané dynamicky (řetězením) negeneruje, piš je celé.
- Po změně tříd pusť `npm run build`, jinak lokální náhled nové třídy nezobrazí.
  Do gitu se `css/style.css` necommituje.

## Záměrná rozhodnutí (neměnit bez domluvy)

- **Tailwind zůstává na v3.4.** v4 vyžaduje Safari 16.4+ a starší iPhony by web viděly bez stylů.
  Mění i chování `hover` na dotykových zařízeních a `space-x/y`. Pro tenhle web by v4 nic nepřinesla.
- **Scrollování na sekce řeší JS** (`window.scrollTo` + `history.pushState`), ne nativní kotvy.
  S nativními kotvami Safari scrolloval nadvakrát s poskočením, protože sekce jsou kvůli animaci posunuté
  o 20 px (`translateY`). `scroll-padding-top` v CSS zůstává kvůli přímému otevření odkazu s `#sekce`.
- **Animace sekcí** i plynulé scrollování se vypínají při `prefers-reduced-motion` a v tisku jsou vidět všechny
  sekce. Animace je v `src/input.css` jen pro `@media screen and (prefers-reduced-motion: no-preference)`,
  JS jen přidá `<html>` třídu `js` a zobrazené sekci třídu `is-visible`.
- **Žádné externí CDN pro font ani ikony.** Patička tvrdí, že web neshromažďuje osobní údaje.
  Externí jsou jen LEI widget (leiadmin.com) a Cloudflare Web Analytics. Nic dalšího, co posílá data třetím
  stranám (Google Fonts apod.), nepřidávej.
- **Font:** proměnná Open Sans 300–800. V původní verzi se `font-medium` (500) nenačítal a kreslil se jako 400,
  proto ho menu nemá. Nové váhy se vykreslí skutečně.
- **Kontrast:** oranžová tlačítka (`bg-accent`) mají tmavý text (`text-dark`). Bílá na `#f59e0b` nesplňuje WCAG.

## Ikony

- SVG sprite je na začátku `<body>`: symboly `i-…` z Font Awesome Free 7 (CC BY 4.0, poznámka s licencí
  ve spritu musí zůstat).
- Použití, obal nese velikost a barvu, `viewBox` musí odpovídat symbolu:
  ```html
  <span aria-hidden="true" class="inline-block text-accent text-xl leading-none mr-3"><svg class="icon" viewBox="0 0 512 512"><use href="#i-circle-check"/></svg></span>
  ```
- `.icon` má výšku `1em` a `vertical-align: -0.125em` (chová se jako dřívější ikonový font).
  Obal `inline-block` drží výšku řádku podle třídy velikosti textu.
- Pro novou ikonu vezmi SVG z balíčku `@fortawesome/fontawesome-free` (`svgs/solid|regular`) a přidej `<symbol>`
  do spritu. Některé ikony (`file-pdf`) kreslí mimo viewBox, proto `symbol { overflow: visible }`.
- Ikona vedle textu: řádek je `flex items-baseline`, ikona sedí na účaří prvního řádku textu bez ohledu na jeho
  velikost. Obal ikony má `text-xl leading-none` (aby nezvětšoval výšku řádku), žádné `mt-*` ani `leading-*`
  podle velikosti textu. V Kontaktu mají ikony navíc jednotnou šířku `w-5 text-center`.

## Soubory a obsah

- **`img/razitko_podpis.jpg` nemazat ani nepřejmenovávat.** Na web ho neodkazuje HTML, ale e-mailový podpis
  ho načítá z veřejné URL.
- Obecně: **soubory v `img/` a `files/` nemaž ani nepřejmenovávej bez dotazu.** I když je `index.html` nepoužívá,
  můžou na ně odkazovat e-maily, podpisy nebo dokumenty u zákazníků.
- Adresy firmy:
  - **Prokopa Velikého 718, Vysoké Mýto**: kancelář, kontaktní adresa (sekce Kontakt i JSON-LD, záměrně celá).
  - **Pivovarská 401, 566 01 Vysoké Mýto**: jen formální sídlo z obchodního rejstříku, fyzicky tam nikdo není.
    Na webu je jen v patičce.
- Patička musí obsahovat údaje podle **§ 435 občanského zákoníku**: obchodní firmu, sídlo, IČO a zápis v OR
  (Krajský soud v Hradci Králové, oddíl C, vložka 44817).
- Firemní údaje: IČO 08669635, LEI 984500C6HK2FAD54FN98, vznik 6. 11. 2019, e-mail info@bozp-po-syrovy.eu,
  telefon +420 775 309 288. Při změně je uprav i v JSON-LD v hlavičce.

## Kontrola změn

- Změny ověřuj v prohlížeči na šířkách **390, 768 a 1440 px**: mobil, tablet s hamburger menu (do 1023 px),
  desktop.
- Headless Chromium (`chromium --headless=new`) je k dispozici. Pro celostránkové screenshoty emuluj
  `prefers-reduced-motion: reduce`, jinak jsou nezobrazené sekce průhledné.
- Chování specifické pro Safari (scroll, SVG) headless Chromium neodhalí. U takových změn požádej uživatele
  o kontrolu v Safari.
- Formátování podle `.prettierrc`: odsazení 4 mezery, šířka řádku 120.
