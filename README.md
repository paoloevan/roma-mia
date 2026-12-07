# Roma Mia — Atlante Urbano di Roma (IT / EN)

Sito statico multi-pagina bilingue (Italiano / Inglese) costruito con **Astro**, pronto per il deploy gratuito su **Vercel**, ottimizzato per motori di ricerca (**SEO** con `hreflang`, `sitemap-index.xml`, `Schema.org`) e assistenti AI (**GEO / `llms.txt`**).

## Struttura
- **4 Volumi tematici** (`I. Classici`, `II. Roma Segreta`, `III. Ville e Parchi`, `IV. Novecento e Borghi`) per **48 itinerari** completi.
- Edizione bilingue completa (`/` in italiano, `/en/` in inglese).

## Personalizzazione rapida
Apri il file `src/config/site.ts`:
- `showSupport`: imposta `true` quando vuoi attivare i box PayPal.
- `paypalUrl`: inserisci il tuo link reale (es. `https://www.paypal.me/tuonome`).
- `url`: se colleghi un dominio personalizzato o ottieni un URL `.vercel.app` diverso, aggiornalo qui, in `astro.config.mjs` e in `public/robots.txt`.

## Comandi locali
```bash
npm install
npm run dev       # Anteprima live in locale (http://localhost:4321)
npm run build     # Compila il sito statico in dist/
npm run preview   # Anteprima del sito compilato
```

## Deploy su Vercel
1. Importa questo repository su [vercel.com/new](https://vercel.com/new).
2. Vercel riconoscerà **Astro** automaticamente (`astro build` -> `dist/`).
3. Clicca **Deploy**: ogni futuro `git push` su `main` aggiornerà il sito automaticamente.
