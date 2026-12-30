---
title: "Send en påminnelse og eksporter lesebekreftelser"
linkTitle: "Påminnelser og dokumentasjon"
description: "Sjekk hvem som vil få e-post, skill mellom planlagt og manuell oppfølging og eksporter en filtrert rapport."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Leselister", "Påminnelser", "CSV", "Dokumentasjon"]
preview_image: "reminders.png"
audience: "admin"
weight: 12
group: 3
search_terms: ["Sending av påminnelser", "E-postoppfølging", "Eksporter lesebekreftelser", "Påminnelse", "Send lesepåminnelse"]
---

Bruk planlagt oppfølging for gjentatte påminnelser og manuell oppfølging når du vil kontrollere mottakerne først. En påminnelse registrerer ingen lesebekreftelse.

## Sett opp en plan {#scheduled}

Sjekk [rapporttilgang (11105) og påminnelser (11107)](../permissions/#roles) for listens avdeling. Ved publisering med planlagte påminnelser til leserne trenger du begge i tillegg til tilgang til administrasjon og publisering.

Åpne **Flere innstillinger → Påminnelser og revisjon** i utkastet. Velg **Aktiver planlagt e-postoppfølging**, angi antall dager mellom gjentatte påminnelser og velg **Ferdig**. Lagre og [gå gjennom listen](../publish/). Påminnelse til eieren om gjennomgang er et eget valg.

Det kan fortsatt komme e-post om nye leseoppgaver når gjentatte påminnelser er slått av. Hvis du øver, bruker du forhåndsvisning og stopper før publisering.

## Kontroller en manuell påminnelse {#preview}

1. Åpne [Lesestatus](../status/). Gå tilbake til dagens rapport hvis **Per tidspunkt** er valgt. Filtrer på listen og personen du vil kontakte. Sjekk oppgaven som gjenstår.
2. Velg **Oppfølging**. Utvid mottakeren og les adresse, emne og melding. Kontroller hvor mange som kan få e-post og hvorfor noen eventuelt er utelatt.
3. For å stoppe velger du **Lukk**. For å sende velger du **Legg oppfølgingsmelding i kø**. QM+ sjekker på nytt om oppgaven er fullført eller utilgjengelig før utsending.

![Utvidet forhåndsvisning for Sam med én aktuell mottaker](reminders.png "Eksemplet stopper i forhåndsvisningen. Legg oppfølgingsmelding i kø bestiller utsending til aktuelle mottakere.")

Velg **Handlinger (…) → Sending av påminnelser** for å kontrollere leveringen før du prøver igjen. Sjekk [11107](../permissions/#roles) hvis oppfølging mangler.

## Eksporter samme utvalg {#export}

Gå tilbake til rapporten og kontroller avdeling, liste, person og datoer. Velg **Handlinger (…) → Eksporter CSV**. Åpne filen og sammenlign dokument og leser med **Detaljer** i rapporten. En eksport filtrert på Sam omfatter et annet utvalg enn avdelingsrapporten.

![Handlingsmeny i Lesestatus med Eksporter CSV og Sending av påminnelser](export.png "Sjekk filtrene før eksport. Den som ser rapporten, trenger egen tillatelse til å eksportere.")

## Når selve tildelingen er feil {#adjust}

Med tilgang til administrasjon og publisering kan du merke aktuelle rader i dagens visning av **Lesekrav**. Bruk **Endre valgte leseoppgaver** for å forhåndsvise endret frist, ny lesing, tilbaketrekking eller gjenoppretting der valgene er tilgjengelige. Sjekk antallet før du bruker endringen. Ny lesing oppretter et nytt lesekrav. Bruk **Oppfølging** for en vanlig påminnelse.
