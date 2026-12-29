# Piano gara granfondo

App web in italiano che, dai file FIT delle tue uscite e dal GPX di una gara, prepara un piano per gestire la fatica: watt per ogni fase, forbice di tempo, margine ai cancelli, cosa mangiare e quando.

Funziona nel browser, si installa su Android e iPhone e va anche senza rete. I file restano sul dispositivo: non ci sono account né server.

## Aggiornare le gare

Tutto è in `gare.json`. Ogni gara ha:

| Campo | Significato |
|---|---|
| `name` | Nome mostrato |
| `re` | Parole che la riconoscono nel nome (espressione regolare) |
| `km` | Lunghezza minima e massima del GPX |
| `yr` | Edizione. `next: 1` accetta anche l'anno dopo |
| `start` | Ora di partenza, `null` se non si conosce |
| `max` | Tempo massimo in ore |
| `cuts` | Cancelli: luogo `n`, `km`, ora `at`. `road: true` se è solo la riapertura al traffico |
| `climbs` | Nome e km in cima delle salite |
| `fees` | Quote e ultimo giorno valido |
| `note`, `src` | Avvertenze e pagine ufficiali usate |

## Limiti

Il calcolo è stato verificato sui file di un solo ciclista: errore medio circa 4% su 12 previsioni incrociate. Non considera vento, sterrato, code e forature. Verifica sempre orari e cancelli sul regolamento. Non sostituisce un medico o un preparatore.

I caratteri Barlow sono distribuiti con licenza SIL Open Font (`font/LICENSE.txt`).
