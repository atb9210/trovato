# Architettura

    QStash ──> /api/tick ──> Browser Use (Subito) ──> filtro ──> Turso ──push──> telefono
    UI ──> lib/contratto.ts ──> modules/<dominio> ──> database

| Modulo | Fa |
|---|---|
| `ricerche` | Crea, elenca, elimina |
| `annunci` | Annunci trovati e i 3 migliori |
| `giro` | Cerca, filtra, avvisa, registra il costo |
| `notifiche` | Iscrizioni e invio Web Push |
| `consumi` | Credito Browser Use e chiamate QStash |
| `demo` | Accesso con un tocco e sola lettura per i visitatori |

## Scelte

- **Una sola sessione browser per giro:** il tempo browser si paga una volta. Circa 0,1 centesimi a giro nelle prove.
- **Solo il documento HTML:** i dati stanno in `__NEXT_DATA__`, il resto è traffico proxy sprecato.
- **`qso=true`:** Subito cerca solo nel titolo.
- **Virgolette:** il testo deve comparire identico, parole di seguito.
- **Primo giro:** memorizza e manda una sola notifica «Ricerca pronta».
- **Anche il primo controllo passa da QStash:** una strada sola per tutti.
- **Aggiornamento a evento:** la push avvisa anche l'app aperta, che rilegge. Con le notifiche spente, rilettura ogni 10 secondi solo mentre un controllo è in corso.
