# CLAUDE.md

Firemní web **SLUŽBY BOZP a PO s.r.o.** (https://bozp-po-syrovy.eu): jednostránkový statický web na GitHub Pages.
Bez frameworku a bez build kroku pro HTML/JS, sestavuje se jen CSS (Tailwind).

## Struktura

| Cesta | Obsah |
|---|---|
| `index.html` | celý web: hlavička (meta, Open Graph, JSON-LD), SVG sprite s ikonami, sekce, patička |
| `js/script.js` | mobilní menu, scrollování na sekce, zvýraznění aktivní sekce, animace sekcí, rok v patičce |
| `brand/brand.css` | **společný vzhled s portálem**: písmo, barvy `brand-*`, kostra `site-…`, tlačítka, karty, pole |
| `src/input.css` | vstup Tailwindu: import `brand/brand.css`, přechod v hero, animace sekcí |
| `css/style.css` | **generovaný** výstup Tailwindu, není v gitu |
| `fonts/` | Open Sans (variabilní woff2, latin + latin-ext), licence `OFL.txt` |
| `img/`, `files/` | obrázky a dokumenty (osvědčení, výpis z OR, LEI certifikát) |
| `.github/workflows/pages.yml` | build CSS a nasazení na GitHub Pages |
| `CNAME`, `robots.txt`, `sitemap.xml` | doména a SEO soubory |
| `favicon.ico`, `apple-touch-icon.png` | favicon (maskot ve firemních barvách), viz Favicon a logo |

## Git a nasazení

- Vyvíjí se **přímo na `master`**, bez feature větví.
- **Nikdy nepushuj bez výslovného pokynu.** Push na `master` spustí workflow a web se rovnou nasadí.
- Co oprava, to jeden commit. Commit zprávy píšeme česky, **bez diakritiky**, krátce, např.
  `Oprava zalamovani menu na tabletu`.
- Workflow nahrává na web **jen vyjmenované soubory** (krok „Příprava souborů webu“ v `pages.yml`):
  `index.html favicon.ico apple-touch-icon.png CNAME robots.txt sitemap.xml css js img files fonts`.
  **Nový soubor nebo složku v kořeni repa, která má být na webu, je nutné do workflow doplnit.**
- V Settings → Pages je jako Source nastavené „GitHub Actions“.

## Build a lokální náhled

```sh
npm install                  # jednorázově (Tailwind CSS v4)
npm run build                # css/style.css (minifikovaný)
npm run watch                # průběžný build při úpravách
python3 -m http.server 8000  # náhled; bez buildu nebudou styly
```

- Tailwind hledá třídy v `index.html` a `js/` (`@source` v `src/input.css`). Třídy skládané dynamicky (řetězením)
  negeneruje, piš je celé.
- Po změně tříd pusť `npm run build`, jinak lokální náhled nové třídy nezobrazí.
  Do gitu se `css/style.css` necommituje.

## Společný vzhled s portálem

Web a portál (`portal.bozp-po-syrovy.eu`, soukromé repo `jsyrovy/portal.bozp-po-syrovy.eu`) mají vypadat jako jeden
web: stejná lišta hlavičky (logo a název), patička, písmo, velikosti a komponenty. Portál má vlastní menu a odkaz
„Hlavní web“ místo menu webu.

- Vzhled je v **`brand/brand.css`** (Tailwind v4: `@theme` a třídy v `@layer components`). Portál ho bere jako npm
  závislost `github:jsyrovy/bozp-po-syrovy.eu#<commit>` a importuje ve svém CSS. Fonty z `fonts/` si bere taky.
- Hlavička a patička jsou v `index.html` a v portálu (`src/app/components/Header.tsx`, `Footer.tsx`) se stejnými
  třídami `site-…`. **Patička je v obou repech stejná** (copyright a údaje podle § 435), z hlavičky je společná
  lišta s logem a názvem. Při změně patičky nebo lišty uprav obě repa. Shodu hlídá E2E test v portálu
  `e2e/production/brand.spec.ts`, který vykreslí HTML webu se styly portálu a porovná rozvržení.
- Kontakty jsou jen v sekci Kontakt webu, v patičce ne. Věta o Cloudflare Web Analytics je na konci sekce
  Kontakt, protože patička musí být stejná jako v portálu a portál osobní údaje zpracovává.
- Na stránkách používej třídy z `brand.css` (`btn btn-primary`, `card`, `heading-2`, `check-list`…) a utility
  Tailwindu jen na rozložení. Nové opakované prvky přidávej do `brand.css`, ne jako dlouhé řetězce utilit.
- Tlačítko „Portál“ je v hlavičce a v mobilním menu webu zakomentované, dokud portál neběží.
- Po změně v `brand/` je potřeba v portálu posunout commit závislosti (`npm install --save-exact
  github:jsyrovy/bozp-po-syrovy.eu#<commit>`), jinak portál zůstane na staré verzi.

## Záměrná rozhodnutí (neměnit bez domluvy)

- **Tailwind v4** (od 1. 12. 2026, kvůli společnému vzhledu s portálem). Vyžaduje Safari 16.4+, starší iPhony
  (iOS 16.3 a starší) vidí web bez stylů, to je přijaté vědomě. `hover:` se v4 uplatní jen na zařízeních
  s myší.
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
- **Kontrast:** oranžová tlačítka (`btn-accent`) mají tmavý text. Bílá na `#f59e0b` nesplňuje WCAG.

## Ikony

- SVG sprite je na začátku `<body>`: symboly `i-…` z **Lucide** (ISC, poznámka s licencí ve spritu musí zůstat).
  Portál používá stejné ikony z `lucide-react`.
- Použití: `<svg class="icon" aria-hidden="true"><use href="#i-circle-check"/></svg>`. Všechny symboly mají
  `viewBox="0 0 24 24"` a kreslí se tahem; `.icon` (v `brand/brand.css`) má velikost `1em` a barvu `currentColor`,
  takže velikost a barvu nese rodič nebo třídy `text-*`.
- Novou ikonu najdi na lucide.dev („Copy SVG“) a přidej do spritu jako `<symbol id="i-název" viewBox="0 0 24 24">`
  jen s vnitřními prvky (`path`, `circle`…), bez atributů `stroke`/`fill`.
- Ikona vedle textu v seznamu: `<ul class="check-list">`, v `<li>` nejdřív ikona, pak `<span>` s textem. Řádek je
  `flex items-baseline` a `brand.css` ikonu posune na střed malých písmen prvního řádku.

## Favicon a logo

- Zdroj je **`img/logo.svg`** (maskot, viewBox 64 × 64, kruh, barvy z `brand.css`). Slouží jako SVG favicon i jako
  logo v hlavičce.
- Z něj jsou vygenerované:
  - `favicon.ico` (PNG 16, 32 a 48 px, průhledné rohy) a `apple-touch-icon.png` (180 px, plný čtverec bez
    průhlednosti, rohy zaobluje iOS). **Musí zůstat v kořeni webu**, prohlížeče a iOS je tam hledají i bez odkazu
    (např. u PDF z `files/` otevřeného přímo v prohlížeči).
  - `img/logo.png` (512 px, neprůhledný čtverec) pro Open Graph a JSON-LD. Sociální sítě průhlednost kreslí černě.
- Při změně loga vygeneruj ICO a PNG znovu, např. vykreslením SVG do `<canvas>` v headless Chromiu.
- **Portál bere `img/logo.svg`, `favicon.ico` a `apple-touch-icon.png` přímo z tohoto repa** (závislost
  `bozp-po-syrovy.eu`, plugin `webIcons` ve `vite.config.ts` portálu). Nepřejmenovávat ani nepřesouvat, jinak
  selže build portálu. Po změně loga stačí v portálu posunout commit závislosti.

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
