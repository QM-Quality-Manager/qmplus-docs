---
title: "Avslutt en mobiløkt"
linkTitle: "Mobiløkter"
description: "Bruk kontoopplysningene og tidspunktene til å finne mobiløkten du vil avslutte."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Tokener", "Mobiltilgang", "Tilbakekalling"]
preview_image: "mobile.png"
weight: 5
group: 2
---

Sam har byttet telefon. Ukesrapporten skal fortsette å kjøre mens du avslutter økten på den gamle mobilen.

## Finn økten

1. Åpne [Tokener](https://qmplus.app/module/admin/security-hub/tokens) og velg **Påloggede mobil brukere**.
2. Søk etter brukeren. Sammenlign avdeling, brukertype og datoer hvis navnet vises flere ganger.
3. Velg selve raden for å åpne sidepanelet. Sjekk at brukernavnet og e-postadressen tilhører riktig konto.

![Listen Påloggede mobil brukere med en oppføring for Sam Demo](mobile.png "Her ser du brukerne og datoene for mobiløktene. Ukesrapporten ligger i listen API nøkler.")

## Kontroller tidspunktene og avslutt økten

Sammenlign **Sist aktiv** og **Utløpsdato** med det du vet om økten. Navnet alene forteller deg ikke hvilken telefon som ble brukt. Hvis flere rader ser like ut, kan du sjekke tidspunktene med brukeren før du velger en av dem.

![Sidepanelet for Sam Demo med konto, siste aktivitet, utløpsdato og knappen Logut bruker](disconnect.png "Knappen Logut bruker gjelder mobiløkten du har åpnet.")

Velg **Logut bruker** og bekreft slettingen av tokenet. Gå tilbake til mobillisten og sjekk at oppføringen har forsvunnet. Brukeren kan fortsatt ha andre tokener, blant annet API-tokenet for rapporten. Personen kan logge inn på nytt hvis kontoen fortsatt har tilgang.

Hvis du vil undersøke en mislykket pålogging, går du til [Sikkerhet og pålogginger](../../security/).
