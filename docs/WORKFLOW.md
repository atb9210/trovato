# Come l'abbiamo costruita

Una persona decide e prova sul telefono; Gemini disegna; Claude Code scrive e verifica.

1. **Problema e prodotto** in una pagina.
2. **Design con Gemini**, poi correzioni sui suoi file invece di riscriverli.
3. **Backend a moduli** con i test, frontend a componenti che passa da un solo contratto.
4. **Pubblicazione presto**, poi prove vere dall'iPhone e correzioni una alla volta.

## Cosa è andato storto

| Sintomo | Causa | Correzione |
|---|---|---|
| Online ogni controllo dava 500 | Vercel non includeva un file di `playwright-core` | `outputFileTracingIncludes` |
| «Access Denied» aprendo un annuncio | VPN sul telefono | Spenta |
| 9 risultati su 30 | La ricerca di Subito è larga, il filtro scartava gli altri modelli | `qso=true` |
| «Le notifiche non arrivano» | Il primo giro era muto di proposito | Notifica «Ricerca pronta» |
| Pagina ferma dopo aver creato una ricerca | Nessun ritorno dal server | La push aggiorna l'app aperta |
| M1 base tra i risultati «M1 pro» | Parole controllate separatamente | Frase esatta tra virgolette |

## Lezione

La soluzione più corta va presentata insieme alle alternative: la prima proposta per l'aggiornamento era rileggere a tempo, quella buona (la push che c'era già) è uscita dalle domande di chi usa l'app.
