# bozp-po-syrovy.eu

Statický web na GitHub Pages (doména v `CNAME`).

## Styly (Tailwind CSS)

Styly se negenerují v prohlížeči, ale předem do `css/style.css`, který je commitnutý v repu.
**Po každé změně tříd v `index.html` nebo `js/` nebo úpravě `src/input.css` je potřeba CSS znovu sestavit**,
jinak nové třídy na webu nebudou fungovat.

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
python3 -m http.server 8000
```
