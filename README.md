# bozp-po-syrovy.eu

Firemní web SLUŽBY BOZP a PO s.r.o.: statický web na GitHub Pages, sestavuje se jen CSS (Tailwind CSS v4).
Vzhled je společný s portálem `portal.bozp-po-syrovy.eu`, viz `brand/brand.css`.

```sh
npm install                  # jednorázově
npm run build                # sestaví css/style.css (není v repu)
python3 -m http.server 8000  # lokální náhled
```

Push na `master` web rovnou nasadí. Struktura repa, nasazení, konvence a záměrná rozhodnutí jsou
v [CLAUDE.md](CLAUDE.md).
