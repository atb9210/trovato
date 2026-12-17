# Schema dei dati

| Tabella | Chiave | Contiene |
|---|---|---|
| `ricerche` | `id` | utente, parola, regione, prezzo massimo, frequenza, prossimo controllo, avviata |
| `annunci` | `ricerca_id` + `urn` | titolo, prezzo, comune, indirizzo, data. Spariscono con la ricerca |
| `iscrizioni` | `endpoint` | utente e chiavi Web Push |
| `sessioni` | `id` | quando, quante ricerche, costo del browser |
| `profili` | `utente` | chat Telegram (non più usata) |

La chiave `ricerca_id` + `urn` è ciò che rende un annuncio «nuovo» una volta sola.
