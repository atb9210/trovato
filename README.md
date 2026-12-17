# SnipeDeal

Avvisa su Telegram quando su Subito compare un annuncio che corrisponde a una ricerca.

**Stato:** in sviluppo. Funzionano database, motore Browser Use e giro dei controlli. Mancano login (Clerk), pagine e pianificazione (QStash).

## Come funziona

    QStash (ogni 15 min) → /api/tick → ricerche in scadenza → una sessione Browser Use
    → annunci nuovi e pertinenti → Turso → Telegram

Frequenze: 15 min, 30 min, 1 h, 3 h, 6 h, 12 h, giornaliero.

## Prova

    cp .env.example .env   # inserire BROWSER_USE_API_KEY
    npm install
    npm run check          # un giro vero su database in memoria
