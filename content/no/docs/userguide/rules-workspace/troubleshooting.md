---
title: "Finn årsaken til uventede resultater"
linkTitle: "Feilsøking"
description: "Finn ut hvorfor en regel mangler, en person vises flere ganger eller en endring ikke har trådt i kraft."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Regler", "Feilsøking", "Simulering", "Saksbehandling"]
preview_image: empty.png
weight: 9
group: 3
---

Ta utgangspunkt i en sak du kjenner. Skriv ned sakstype, skjema, avdeling, kategori og prioritet. Finn navnet på regelen og personen du forventet å se. Endre én verdi om gangen.

## Regelen mangler eller et valg er utilgjengelig

| Hva ser du? | Sjekk dette først |
| --- | --- |
| Knappen for å opprette en regel mangler | Bytt fra **Test regler** til **Regler for arbeidsflyt** eller **Varslingsregler**. |
| En regel mangler i listen | Nullstill filtrene og velg **Alle**. Se i den andre fanen hvis regelen sender et varsel. |
| **Regeltype** er grå eller et valg mangler | Velg **Sakstype** først. **Godkjenn tiltak** finnes for **Tiltak**. Du kan overstyre startstatus for **Melding**. |
| Et valg for forfall vises bare i testen | Når du oppretter en varslingsregel, kan du velge opprettelse eller avslutning. Flere valg i simuleringen betyr ikke at alle kan opprettes som nye regler. |
| En lagret regel har en advarsel | Åpne regelen og sjekk brukere, avdelinger, skjemaer, kategorigrupper og prioriteringer. Bytt ut utdaterte valg og test igjen. |

## Testen viser andre personer enn ventet

**Ingen treff.** Sjekk at regelen er aktiv og at du har valgt riktig hendelse. Fyll ut alle egenskapene regelen angir. Prøv [de to testene med bestillingsskjemaet](../simulate/#orders). For regler som finner saksbehandlere eller mottakere, bør du også sjekke at brukeren er aktiv.

**For mange treff.** Åpne hver regel som ga treff, og sammenlign filtrene. En regel uten avdelingsfilter kan gjelde for flere avdelinger. Samme person kan stå på flere rader. Sammenlign regelnavnene før du fjerner noen.

**Riktig person i testen, men personen mangler i skjemaet.** Sjekk saksbehandlerfeltet i skjemaet som faktisk brukes. [Tidlige og ekstra saksbehandlere](../rule-types/) kan være tilgjengelige på ulike trinn.

**Riktig mottaker, men varselet uteblir.** Kontroller hendelsen på den faktiske saken og mottakerens varslingsinnstillinger. En simulering sender ingen varsler.

## Du får ingen bekreftelse når du lagrer {#status}

For en regel om saksbehandling eller varsling sjekker du tittel, sakstype, regeltype og at minst én bruker er valgt. Kontroller også tittelen på eventuelle andre språk du har lagt til. En rolle alene fyller ikke ut **Brukere**.

For en **startstatus som avhenger av kategori**, sjekker du det publiserte skjemaet, arbeidsflyten, valgt status og minst én enkeltkategori. Det kan skje at systemet sjekker om en bruker er valgt, selv om **Brukere** mangler i dette skjermbildet. Hvis du ikke får bekreftelse, noter valgene før du går ut. Åpne regellisten på nytt og sjekk hva som er lagret. Hvis endringen mangler, oppgi skjema, status og kategori til brukerstøtte. La andre brukertildelinger stå uendret.
