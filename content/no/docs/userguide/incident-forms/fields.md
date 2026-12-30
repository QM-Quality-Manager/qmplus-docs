---
title: "Velg felt, vilkår og skjermede svar"
linkTitle: "Velg felt, vilkår og skjermede svar"
description: "Velg riktig felt for hvert spørsmål og kontroller hvordan feltet virker for forskjellige lesere."
weight: 4
group: 1
tags: ["Lag et avviksskjema", "Skjemaer", "Konfigurer et felt"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
preview_image: "overview.png"
audience: "admin"
search_terms: ["Skjulte felt", "Skjult felt", "Skjul et felt"]
---

[Åpne Skjemaer i QM+](https://qmplus.app/module/admin/forms-hub/forms).

Prøv dette i et ferdig eksempel. [Be om en beskrivelse av utbedringen ved en sluttkontroll](../workshop-quality/#condition) eller [spør om mulige konsekvenser ved en nestenulykke](../health-safety-deviation/#condition).

## Konfigurer et felt {#steps}

![Fanen Oppsett med feltene i eksempelskjemaet](screen-layout.png "Åpne Oppsett for å arbeide med feltene. Se hvilke felt som følger med skjematypen før du legger til flere.")

1. Åpne **Oppsett** i skjemaet. Velg en komponent og rediger ledetekst, hjelp, størrelse og tilgjengelighet. Bruk hendelsesdato for tidspunktet da avviket oppstod. Et vanlig tekstfelt kalt «Dato» gir ikke samme strukturerte verdi.
2. Velg tilleggsspørsmålet *Hvilken etasje?* under **Avhengigheter**. Vis det når *Sted* er *Trapp*. Prøv begge svarveiene. Hvis lagring gir varsel om en sirkel, sjekk om to felt er avhengige av hverandre.
3. For skjermede opplysninger velger du en [egendefinert tillatelse](../../permissions/custom/) i det skjulte feltet. Gi den samme tillatelsen til riktig bruker eller brukertype. Sammenlign en lagret melding med og uten tillatelsen. Bruk oppdiktet tekst.

## Feltoversikt {#controls}

| Bruk | Eksempel |
| --- | --- |
| Ledetekst, bilde eller dokumentreferanse | Vis veiledning, en skisse eller en prosedyre. |
| Tekst eller rik tekst | Bruk kort tekst til romnummer og lengre tekst til hendelsesbeskrivelsen. |
| Dato eller datointervall | Registrer en hendelse eller perioden den gjelder. |
| Nedtrekksliste eller kategorigruppe | Velg prioritet, avdeling, saksbehandler eller en felles klassifisering. |
| Kalkulator | Angi et beløp, for eksempel reparasjonskostnad. |
| Fil eller manuell signatur | Legg ved dokumentasjon eller signer der det er mulig. |
| Melder, på vegne av, anonymitet | Sjekk hvem som blir registrert før du skriver inn navn. |
| Skjult felt | Styr visningen med valgt tillatelse. Et visningsvilkår alene styrer bare spørsmålsrekkefølgen. |
