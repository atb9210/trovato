# SnipeDeal — DESIGN.md

Sistema di design mobile-first (larghezza di riferimento `390px`) per il monitoraggio rapido di nuovi annunci su Subito.
Obiettivo: far capire in meno di due secondi se aprire un annuncio prima degli altri. Un solo elemento memorabile: **la riga dell'annuncio**, con il prezzo come ancora visiva primaria. Tutto il resto resta silenzioso.

---

## 1. Principi visivi e regole ferree

- **Nessuna ombra.** La gerarchia nasce da sfondo, contrasto di superficie e linee da `1px`.
- **Un solo colore di marca**, scelto per il soggetto (velocità di intervento, mira precisa): **Arancione Bruciato / Ruggine (`#C2410C`)** in chiaro e **Ambra Ruggine (`#FB923C`)** in scuro. Usato *solo* per azione principale, voce attiva in navigazione e indicatore novità.
- **Un solo pulsante pieno per area.** Tutte le altre azioni sono secondarie o distruttive con contorno/testo.
- **Cifre tabellari** (`font-variant-numeric: tabular-nums`) su tutti i prezzi, orari, conteggi e date.
- **Niente elementi decorativi**: zero emoji, zero frecce nei pulsanti, zero statistiche decorative, zero sfumature, zero neon, zero monospazio per i dettagli, zero maiuscoletto sopra i titoli, zero testi uniti da puntini centrali (`·`), zero animazioni di entrata.
- **Caratteri di sistema** senza font esterni: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
- **Safe area iPhone**: rispetta sempre `env(safe-area-inset-top)` e `env(safe-area-inset-bottom)`.
- **Movimento ridotto**: in `@media (prefers-reduced-motion: reduce)` disattivare qualsiasi transizione e la pulsazione dello scheletro di caricamento.

---

## 2. Token colore e rapporti di contrasto (WCAG AA)

Il tema segue automaticamente il sistema tramite `prefers-color-scheme: light | dark`.

### Tema chiaro (`:root`)

| Token | Valore | Uso | Rapporto di contrasto |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F4F4F5` | Sfondo esterno / contenitore pagina | — |
| `--bg-surface` | `#FFFFFF` | Superficie principale, righe, barra nav, pannelli | — |
| `--bg-subtle` | `#FAFAFA` | Righe premute, campi disattivati, scheletri base | — |
| `--bg-accent-soft` | `#FFF7ED` | Sfondo riga annuncio nuovo, badge novità | — |
| `--bg-danger-soft` | `#FEF2F2` | Sfondo banner errore, sfondo azione elimina premuta | — |
| `--border-subtle` | `#E4E4E7` | Divisori orizzontali righe, bordo pannelli e barra nav | — |
| `--border-strong` | `#D4D4D8` | Bordi campi testo, select, pulsante secondario | — |
| `--text-primary` | `#09090B` | Prezzi, titoli, testo primario | `19.6:1` su `#FFFFFF`, `17.9:1` su `#F4F4F5` |
| `--text-secondary` | `#52525B` | Comune, data, metadati, etichette secondarie | `7.5:1` su `#FFFFFF`, `6.8:1` su `#F4F4F5` |
| `--text-muted` | `#71717A` | Testo segnaposto, didascalie non critiche | `4.8:1` su `#FFFFFF` (AA) |
| `--brand` | `#C2410C` | Azione principale, voce attiva, puntino/bordo novità | `5.2:1` con `#FFFFFF` (AA) |
| `--brand-pressed` | `#9A3412` | Pulsante principale premuto | `7.1:1` con `#FFFFFF` |
| `--brand-text` | `#C2410C` | Testo attivo in nav e badge novità | `5.2:1` su `#FFFFFF`, `4.9:1` su `#FFF7ED` |
| `--on-brand` | `#FFFFFF` | Testo sopra pulsante pieno | `5.2:1` su `#C2410C` |
| `--danger` | `#B91C1C` | Testo e bordo eliminazione, errore | `6.1:1` su `#FFFFFF`, `5.6:1` su `#FEF2F2` |
| `--danger-pressed` | `#991B1B` | Pulsante elimina premuto / conferma elimina | `8.0:1` con `#FFFFFF` |
| `--focus-ring` | `#C2410C` | Contorno fuoco visibile (`2px solid`, offset `2px`) | `5.2:1` su `#FFFFFF` |
| `--skeleton` | `#E4E4E7` | Barre di caricamento | — |
| `--backdrop` | `rgba(9, 9, 11, 0.45)` | Velatura dietro finestra di conferma | — |

### Tema scuro (`@media (prefers-color-scheme: dark)`)

| Token | Valore | Uso | Rapporto di contrasto |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#09090B` | Sfondo esterno / contenitore pagina | — |
| `--bg-surface` | `#121215` | Superficie principale, righe, barra nav, pannelli | — |
| `--bg-subtle` | `#1C1C21` | Righe premute, campi disattivati, scheletri base | — |
| `--bg-accent-soft` | `#24140B` | Sfondo riga annuncio nuovo, badge novità | — |
| `--bg-danger-soft` | `#2A1215` | Sfondo banner errore, sfondo azione elimina premuta | — |
| `--border-subtle` | `#27272A` | Divisori orizzontali righe, bordo pannelli e barra nav | — |
| `--border-strong` | `#3F3F46` | Bordi campi testo, select, pulsante secondario | — |
| `--text-primary` | `#FAFAFA` | Prezzi, titoli, testo primario | `18.3:1` su `#121215`, `19.6:1` su `#09090B` |
| `--text-secondary` | `#A1A1AA` | Comune, data, metadati, etichette secondarie | `7.1:1` su `#121215` |
| `--text-muted` | `#8F8F98` | Testo segnaposto, didascalie non critiche | `5.6:1` su `#121215` (AA) |
| `--brand` | `#FB923C` | Azione principale, voce attiva, puntino/bordo novità | `8.5:1` con `#09090B` (AAA) |
| `--brand-pressed` | `#F97316` | Pulsante principale premuto | `7.1:1` con `#09090B` |
| `--brand-text` | `#FB923C` | Testo attivo in nav e badge novità | `7.6:1` su `#121215`, `6.6:1` su `#24140B` |
| `--on-brand` | `#09090B` | Testo sopra pulsante pieno | `8.5:1` su `#FB923C` |
| `--danger` | `#F87171` | Testo e bordo eliminazione, errore | `6.8:1` su `#121215`, `5.8:1` su `#2A1215` |
| `--danger-pressed` | `#DC2626` | Conferma elimina piena in stato critico | `4.6:1` con `#FFFFFF` (AA) |
| `--focus-ring` | `#FB923C` | Contorno fuoco visibile (`2px solid`, offset `2px`) | `7.6:1` su `#121215` |
| `--skeleton` | `#27272A` | Barre di caricamento | — |
| `--backdrop` | `rgba(0, 0, 0, 0.7)` | Velatura dietro finestra di conferma | — |

---

## 3. Scala tipografica

Famiglia unica di sistema. Tutte le cifre monetarie, orari e conteggi usano `font-variant-numeric: tabular-nums`.

| Ruolo | Dimensione | Peso | Interlinea | Letter spacing | Uso |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `title-page` | `20px` | `600` | `28px` | `-0.01em` | Titolo schermata nell'intestazione |
| `price-hero` | `20px` | `700` | `24px` | `-0.02em` | **Prezzo nella riga annuncio** (ancora visiva) |
| `title-item` | `15px` | `600` | `20px` | `0` | Titolo annuncio, parola chiave ricerca |
| `body` | `15px` | `400` | `22px` | `0` | Testi esplicativi, istruzioni Telegram |
| `input` | `16px` | `400` | `24px` | `0` | Campi testo e select (evita zoom automatico iOS) |
| `button` | `15px` | `600` | `20px` | `0` | Pulsanti pieni, secondari, eliminazione |
| `label` | `14px` | `500` | `20px` | `0` | Etichette dei campi modulo |
| `meta` | `13px` | `400` | `18px` | `0` | Comune, tempo trascorso, date controllo |
| `badge` | `12px` | `600` | `16px` | `0` | Etichetta ricerca, etichetta "Nuovo" |
| `nav` | `11px` | `500` | `14px` | `0` | Testo sotto icone barra di navigazione |

---

## 4. Spazi, raggi, bordi, icone

### Scala spazi (multipli di `4px`)
`4px` (`space-1`), `8px` (`space-2`), `12px` (`space-3`), `16px` (`space-4`, margine laterale di pagina), `20px` (`space-5`), `24px` (`space-6`), `32px` (`space-8`), `48px` (`space-12`).

### Raggi di curvatura
- Etichette (`radius-tag`): `6px`
- Campi testo, select, pulsanti, opzioni frequenza (`radius-control`): `10px`
- Pannelli, banner di errore, finestra di conferma (`radius-panel`): `12px`

### Bordi
- `1px solid var(--border-subtle)` per separatori righe, pannelli e bordo superiore barra di navigazione.
- `1px solid var(--border-strong)` per campi testo, select e pulsanti secondari.
- `3px solid var(--brand)` sul lato sinistro (`border-left`) della riga annuncio quando è nuova dall'ultima visita.

### Icone
- Stile solo linea (`fill: none`, `stroke: currentColor`), `stroke-width: 1.75`, `stroke-linecap: round`, `stroke-linejoin: round`.
- Dimensione navigazione: `22×22px`. Dimensione azioni inline (elimina, chiudi, avviso): `18×18px`.
- Set minimo richiesto: `bell` (Annunci), `search` (Ricerche), `plus-circle` (Nuova), `user` (Profilo), `trash-2` (Elimina), `alert-circle` (Errore / Limite), `clock` (Primo controllo in corso), `inbox` (Vuoto).

---

## 5. Specifiche di ogni componente

### 5.1 Barra di navigazione inferiore (`bottom-nav`)
- **Altezza**: `64px + env(safe-area-inset-bottom)`.
- **Struttura**: 4 voci uguali (`grid-template-columns: repeat(4, 1fr)`), ciascuna con area di tocco `min-height: 48px`.
- **Padding**: `6px 8px calc(6px + env(safe-area-inset-bottom))`.
- **Gap** icona-testo: `4px`.
- **Stati**:
  - Normale: sfondo `var(--bg-surface)`, bordo superiore `1px solid var(--border-subtle)`, icona e testo `var(--text-secondary)`.
  - Attivo: icona e testo `var(--brand-text)` (`aria-current="page"`). Nessuno sfondo pillola.
  - Premuto: sfondo `var(--bg-subtle)`.
  - Fuoco: `outline: 2px solid var(--focus-ring); outline-offset: -2px`.

### 5.2 Intestazione pagina (`page-header`)
- **Altezza**: `56px` (+ `env(safe-area-inset-top)` se fissa).
- **Padding**: `0 16px`.
- **Sfondo**: `var(--bg-surface)`, bordo inferiore `1px solid var(--border-subtle)`.
- **Contenuto**: Titolo `20px / 600` a sinistra (`var(--text-primary)`), eventuale conteggio tabellare sobrio a destra (es. `3 / 5` in `var(--text-secondary)`).

### 5.3 Riga annuncio (`listing-row`) — Punto memorabile
- **Struttura**: Unica riga tappabile che apre l'annuncio su Subito in una nuova scheda. Zero foto, zero card staccate, separata solo da `border-bottom: 1px solid var(--border-subtle)`.
- **Padding**: `14px 16px` (in variante nuova: `padding-left: 13px` + `border-left: 3px solid var(--brand)` per mantenere l'allineamento ottico).
- **Gap verticale interno**: `6px`.
- **Ordine di lettura (2 secondi)**:
  1. **Riga 1 (Ancora visiva)**: Prezzo a sinistra (`20px / 700 / tabular-nums`, `var(--text-primary)`) e tempo trascorso a destra (`13px / 400 / tabular-nums`, `var(--text-secondary)`, es. `4 min fa`). Se nuovo dall'ultima visita, etichetta `Nuovo` accanto al tempo trascorso.
  2. **Riga 2**: Titolo dell'annuncio (`15px / 600`, massimo 2 righe con troncamento elegante).
  3. **Riga 3**: Comune a sinistra (`13px`, `var(--text-secondary)`) e etichetta ricerca trovata a destra (`badge`, senza puntini centrali).
- **Stati**:
  - Normale: sfondo `var(--bg-surface)`.
  - Nuovo dall'ultima visita: sfondo `var(--bg-accent-soft)`, bordo sinistro `3px solid var(--brand)`.
  - Premuto: sfondo `var(--bg-subtle)`.
  - Fuoco: `outline: 2px solid var(--focus-ring); outline-offset: -2px`.

### 5.4 Riga ricerca (`search-row`)
- **Padding**: `14px 16px`.
- **Sfondo**: `var(--bg-surface)`, separatore `border-bottom: 1px solid var(--border-subtle)`.
- **Layout**: Due colonne: info principali a sinistra (`flex: 1`, `gap: 6px`), pulsante di eliminazione `44×44px` a destra.
- **Riga 1**: Parola cercata (`15px / 600`).
- **Riga 2**: Etichette discrete affiancate con `gap: 6px` (`regione`, `prezzo max` o `Nessun limite`, `frequenza`).
- **Riga 3**: Due righe di testo `13px / tabular-nums` separate con spazio (senza puntini): `Ultimo controllo: oggi 12:15` e `Prossimo controllo: oggi 12:30`. Se è in corso il primo controllo: `Primo controllo in corso` in `var(--brand-text)`.

### 5.5 Etichette (`tag`)
- **Altezza**: `24px`.
- **Padding**: `2px 8px`.
- **Raggio**: `6px`.
- **Tipografia**: `12px / 600`.
- **Variante neutra** (ricerca, regione, prezzo max, frequenza): sfondo `var(--bg-canvas)`, testo `var(--text-secondary)`, bordo `1px solid var(--border-subtle)`.
- **Variante novità** (`Nuovo`): sfondo `var(--bg-accent-soft)`, testo `var(--brand-text)`, bordo `1px solid var(--brand)`.

### 5.6 Campo testo (`text-input`) e Select (`select-input`)
- **Altezza**: `48px` (area di tocco >= `44px`).
- **Padding**: `0 12px` (select: `0 36px 0 12px` per freccia nativa o SVG `16px`).
- **Tipografia**: `16px / 400` (`var(--text-primary)`).
- **Raggio**: `10px`.
- **Bordo**: `1px solid var(--border-strong)`.
- **Stati**:
  - Normale: sfondo `var(--bg-surface)`.
  - Fuoco: `border-color: var(--brand); outline: 2px solid var(--focus-ring); outline-offset: 0`.
  - Disattivato (limite 5 ricerche): sfondo `var(--bg-subtle)`, testo `var(--text-muted)`, bordo `var(--border-subtle)`.
  - Errore: `border-color: var(--danger)`.

### 5.7 Scelta frequenza (`frequency-grid`)
- **Layout**: Griglia di pulsanti selezionabili (`grid-template-columns: repeat(4, 1fr)`, `gap: 8px`) per le 7 opzioni: `15 min`, `30 min`, `1 h`, `3 h`, `6 h`, `12 h`, `1 giorno`.
- **Altezza ogni opzione**: `44px`.
- **Raggio**: `10px`.
- **Stati**:
  - Normale: sfondo `var(--bg-surface)`, bordo `1px solid var(--border-strong)`, testo `14px / 500` `var(--text-primary)`.
  - Selezionata: sfondo `var(--bg-accent-soft)`, bordo `1.5px solid var(--brand)`, testo `var(--brand-text)` (`font-weight: 600`).
  - Fuoco: `outline: 2px solid var(--focus-ring); outline-offset: 2px`.
  - Disattivata: sfondo `var(--bg-subtle)`, testo `var(--text-muted)`, bordo `var(--border-subtle)`.

### 5.8 Pulsanti
- **Pulsante pieno principale (`btn-primary`)**:
  - Altezza `48px`, padding `0 20px`, raggio `10px`, `15px / 600`, larghezza piena nei moduli.
  - Normale: sfondo `var(--brand)`, testo `var(--on-brand)`.
  - Premuto: sfondo `var(--brand-pressed)`.
  - Fuoco: `outline: 2px solid var(--focus-ring); outline-offset: 2px`.
  - Disattivato: sfondo `var(--bg-subtle)`, testo `var(--text-muted)`, bordo `1px solid var(--border-subtle)`.
- **Pulsante secondario (`btn-secondary`)**:
  - Altezza `44px` (o `48px` se affiancato a principale), padding `0 16px`, raggio `10px`.
  - Normale: sfondo `var(--bg-surface)`, bordo `1px solid var(--border-strong)`, testo `var(--text-primary)`.
  - Premuto: sfondo `var(--bg-subtle)`.
  - Fuoco: `outline: 2px solid var(--focus-ring); outline-offset: 2px`.
- **Pulsante eliminazione icona (`btn-icon-danger`)**:
  - Dimensione `44×44px`, raggio `10px`, sfondo trasparente.
  - Normale: icona `var(--text-secondary)`.
  - Premuto: sfondo `var(--bg-danger-soft)`, icona `var(--danger)`.
  - Fuoco: `outline: 2px solid var(--danger); outline-offset: 2px`.
- **Pulsante conferma eliminazione (`btn-danger-solid`)**:
  - Altezza `44px`, padding `0 16px`, raggio `10px`, sfondo `var(--danger)`, testo `#FFFFFF` (in scuro: `#09090B` o `var(--danger-pressed)` con `#FFFFFF`).

### 5.9 Finestra di conferma (`confirm-dialog`)
- **Overlay**: `var(--backdrop)`.
- **Pannello**: larghezza massima `358px` (`calc(100% - 32px)`), padding `20px`, raggio `12px`, sfondo `var(--bg-surface)`, bordo `1px solid var(--border-subtle)`.
- **Gap verticale**: `12px` tra titolo, testo esplicativo e riga azioni.
- **Azioni**: due pulsanti affiancati `gap: 8px` (`Annulla` secondario a sinistra, `Elimina ricerca` distruttivo a destra).

### 5.10 Avviso di errore e avviso limite (`banner`)
- **Padding**: `12px 14px`, raggio `12px`, `gap: 10px` tra icona e testo.
- **Errore**: sfondo `var(--bg-danger-soft)`, bordo `1px solid var(--danger)`, testo `14px / 20px` `var(--danger)`. Include azione secondaria `Riprova` sotto il messaggio.
- **Limite raggiunto (5/5)**: sfondo `var(--bg-accent-soft)`, bordo `1px solid var(--brand)`, testo `14px / 20px` `var(--text-primary)`.

### 5.11 Stato vuoto (`empty-state`)
- Centrato verticalmente nell'area disponibile, padding `32px 24px`, `gap: 12px`.
- Icona linea `32×32px` `var(--text-muted)`, titolo `17px / 600` `var(--text-primary)`, descrizione `14px / 20px` `var(--text-secondary)` max 2 righe, pulsante pieno singolo.

### 5.12 Scheletro di caricamento (`skeleton-row`)
- Mantiene le proporzioni esatte della riga annuncio (`padding: 14px 16px`, `gap: 8px`).
- Tre barre piatte `var(--skeleton)` con raggio `6px`: prezzo (`76px × 20px`), titolo (`100% × 15px`), metadati (`60% × 13px`).
- Nessuna animazione se `prefers-reduced-motion: reduce`.

---

## 6. Layout schermate e comportamento da `768px`

### Smartphone (`< 768px`, riferimento `390px`)
- Tutte le schermate occupano il `100%` della larghezza con margine laterale di `16px` (`padding-inline: 16px`) per intestazione, moduli e pannelli.
- Gli elenchi (`Annunci`, `Ricerche`) corrono da bordo a bordo (`0px` margine esterno) con padding interno `16px` per riga e separatori orizzontali pieni.
- Spazio inferiore nel contenuto scorrevole: `calc(80px + env(safe-area-inset-bottom))` per evitare sovrapposizioni con la barra di navigazione fissa in basso.

### Tablet e desktop (`>= 768px`)
- L'app mantiene un contenitore centrale di lettura leggibile (`max-width: 640px`, centrato orizzontalmente) con sfondo esterno `var(--bg-canvas)` e bordi laterali `1px solid var(--border-subtle)` sulla superficie `var(--bg-surface)`.
- La barra di navigazione inferiore resta ancorata al contenitore centrale (`max-width: 640px`, centrata) oppure passa a fascia orizzontale superiore compatta di `56px` con le stesse 4 voci.

---

## 7. Testi esatti di interfaccia (italiano)

- **Navigazione**: `Annunci`, `Ricerche`, `Nuova`, `Profilo`
- **Schermata Annunci**:
  - Titolo: `Annunci`
  - Conteggio nuovi: `3 nuovi`
  - Badge riga: `Nuovo`
  - Tempo relativo: `2 min fa`, `18 min fa`, `1 h fa`, `3 h fa`
  - Vuoto (primo accesso): Titolo `Nessun annuncio ancora` · Testo `Crea una ricerca salvata per iniziare a monitorare i nuovi annunci su Subito.` · Pulsante `Crea la prima ricerca`
  - Primo controllo in corso: Titolo `Primo controllo in corso` · Testo `Stiamo cercando gli annunci più recenti per le tue ricerche. Riprova tra qualche minuto.`
  - Errore caricamento: `Impossibile caricare gli annunci al momento. Controlla la connessione e riprova.` · Pulsante `Riprova`
- **Schermata Ricerche**:
  - Titolo: `Ricerche`
  - Contatore: `5 / 5`
  - Senza prezzo max: `Nessun limite`
  - Etichette orari: `Ultimo controllo:` / `Prossimo controllo:`
  - Primo controllo attivo: `Primo controllo in corso`
  - Finestra di conferma eliminazione: Titolo `Eliminare questa ricerca?` · Testo `Non riceverai più avvisi per "${parola}". Gli annunci già trovati resteranno visibili.` · Pulsanti `Annulla` / `Elimina`
- **Schermata Nuova**:
  - Titolo: `Nuova ricerca`
  - Etichette campi: `Parola cercata` (placeholder `es. ThinkPad X1 Carbon`), `Regione`, `Prezzo massimo (facoltativo)` (placeholder `Nessun limite`), `Frequenza di controllo`
  - Aiuto validazione: `Da 2 a 60 caratteri.`
  - Opzioni regione: `Tutta Italia`, `Abruzzo`, `Basilicata`, `Calabria`, `Campania`, `Emilia-Romagna`, `Friuli-Venezia Giulia`, `Lazio`, `Liguria`, `Lombardia`, `Marche`, `Molise`, `Piemonte`, `Puglia`, `Sardegna`, `Sicilia`, `Toscana`, `Trentino-Alto Adige`, `Umbria`, `Valle d'Aosta`, `Veneto`
  - Opzioni frequenza: `15 min`, `30 min`, `1 h`, `3 h`, `6 h`, `12 h`, `1 giorno`
  - Pulsante invio: `Salva ricerca`
  - Limite raggiunto (5/5): `Hai raggiunto il limite di 5 ricerche attive. Elimina una ricerca esistente per aggiungerne una nuova.`
- **Schermata Profilo**:
  - Titolo: `Profilo`
  - Sezioni: `Account`, `Avvisi Telegram`, `Sessione`
  - Campo Telegram: `ID chat Telegram` (placeholder `es. 123456789`)
  - Istruzioni brevi Telegram: `1. Apri Telegram e cerca @userinfobot.` · `2. Invia /start per ricevere il tuo ID numerico.` · `3. Incolla il numero qui sopra e salva.`
  - Pulsante salvataggio Telegram: `Salva ID chat`
  - Pulsante uscita: `Esci dall'account`
