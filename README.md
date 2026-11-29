# bozp-po-syrovy.eu

Statický web na GitHub Pages (doména v `CNAME`).

## Nasazení

Push na `master` spustí GitHub Actions (`.github/workflows/pages.yml`): sestaví CSS a nasadí web na GitHub Pages.
V Settings → Pages musí být Source nastavený na „GitHub Actions“.

Na web se nahrají jen soubory vyjmenované ve workflow (krok „Příprava souborů webu“).
**Nový soubor nebo složku v kořeni repa je potřeba do workflow doplnit.**

## Styly (Tailwind CSS)

Styly se generují do `css/style.css`, který není v repu: při nasazení ho sestaví workflow, lokálně ho
sestavíš sám.

```sh
npm install      # jednorázově
npm run build    # sestaví css/style.css
npm run watch    # průběžné sestavování při úpravách
```

- `src/input.css` – vlastní styly (font, ikony, gradienty)
- `tailwind.config.js` – barvy webu (`primary`, `secondary`, `accent`, `dark`)

## Ikony a font

- Ikony jsou SVG sprite na začátku `<body>` v `index.html` (Font Awesome Free, CC BY 4.0).
  Použití: `<span aria-hidden="true" class="inline-block …"><svg class="icon" viewBox="…"><use href="#i-…"/></svg></span>`.
- Font Open Sans je hostovaný ve `fonts/` (SIL OFL, `fonts/OFL.txt`).

## Lokální náhled

```sh
npm run build    # nebo npm run watch v druhém terminálu
python3 -m http.server 8000
```
