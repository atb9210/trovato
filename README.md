![Trovato](docs/immagini/copertina.png)

# Trovato

L'annuncio giusto su Subito, sul telefono appena compare.

**Prova la demo:** https://snipedeal.vercel.app (pulsante «Entra nella demo», sola lettura)

| | |
|---|---|
| **Problema** | Sull'usato vince chi scrive per primo, e ricaricare Subito a mano non basta |
| **Soluzione** | Ricerche salvate, controllo programmato, notifica sul telefono con un tocco fino all'annuncio |
| **Stato** | Demo online, usata da iPhone |
| **Tecnologie** | Next.js, TypeScript, Tailwind, Drizzle + Turso, Clerk, Upstash QStash, Browser Use, Web Push |

<p>
<img src="docs/immagini/annunci.png" width="200"> <img src="docs/immagini/ricerche.png" width="200"> <img src="docs/immagini/nuova.png" width="200"> <img src="docs/immagini/installa.png" width="200">
</p>

Gli annunci negli screenshot sono inventati.

## Come funziona

    QStash (ogni 15 min) → /api/tick → ricerche in scadenza → una sessione Browser Use
    → annunci nuovi e pertinenti → Turso → notifica push

## Documenti

- [Prodotto](docs/PRODOTTO.md)
- [Architettura](docs/ARCHITETTURA.md)
- [Schema dei dati](docs/SCHEMA.md)
- [Design](docs/design/DESIGN.md)
- [Marchio](docs/MARCHIO.md)
- [Come l'abbiamo costruita](docs/WORKFLOW.md)
- [Scheda in una pagina](docs/Trovato-scheda.pdf)

## Prova in locale

    cp .env.example .env   # inserire le chiavi
    npm install
    npm run db:migra       # crea le tabelle
    npm test && npm run tipi

## Limiti

- Legge solo la prima pagina di Subito (30 annunci per ricerca a ogni giro).
- Gli accessori (cover, display) passano il filtro.
- Al massimo 5 ricerche per utente e 20 per giro.
- Se escono molti annunci nuovi insieme, arriva una notifica per ognuno.

## Note: cose da fare

- Escludere annunci rotti e per ricambi.
- Non segnare «Sotto media» gli accessori.
- Riassumere in una notifica sola oltre 3 annunci nuovi.
- Togliere il codice Telegram, non più usato.
