---
title: "Sett opp en dokumentarbeidsflyt"
linkTitle: "Dokumentarbeidsflyter"
description: "Bestem hvor et nytt dokument skal ligge, hva forfatteren kan gjøre og hvordan publisering påvirker statusen."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Dokumentarbeidsflyter", "Maler", "Publisering"]
preview_image: document-actions.png
weight: 11
group: 2
---

## Start med en egen arbeidsflyt

For en prosedyre ved skolen kan du bruke *Utkast → Til gjennomgang → Publisert*. Opprett en ny arbeidsflyt med **Enhetstype → Dokument**, eller åpne en eksisterende dokumentarbeidsflyt. Du får da fanen **Maler**.

Opprett statusene i gruppene **Åpen**, **Under arbeid** og **Lukket**. Legg til overgangene *Send til gjennomgang* og *Publiser*. Sjekk start- og sluttstatus under **Generelt**. Et navn som *Publiser* beskriver overgangen. Kontroller også publiseringsvalgene nedenfor.

## Velg plassering og dokumenttype

Under **Maler → Standard dokumentposisjoner** velger du **Legg til posisjon**. Velg avdeling, mappe, synlighet og tilgang for nye dokumenter. Legg til flere posisjoner hvis dokumentet skal være synlig flere steder.

![Standard dokumentposisjoner med Legg til posisjon](positions.png "Velg hvor nye dokumenter fra denne arbeidsflyten skal vises.")

Velg **Standard dokumenttype**, for eksempel **Tekstbehandler** når forfatterne skal skrive prosedyren i QM+.

![Dokumentstandarder med valg av dokumenttype](default-type.png "Dokumenttypen forhåndsvelges ved opprettelse.")

## Avklar hva som skjer med kommentarer og endringer

![Valg for gjennomgang, sporing av endringer og DOCX-eksport](review.png "Disse innstillingene gjelder dokumenter av typen Tekstbehandler.")

- **Spor endringer som standard** starter nye dokumenter med sporing.
- **Krev løst gjennomgang før publisering** betyr at kommentarer må være løst og endringer godtatt eller avvist før publisering.
- **Fjern gjennomgangsinformasjon ved publisering** fjerner kommentarer og endringsmarkeringer fra den publiserte kopien. Tidligere versjoner og godkjenningshistorikk beholdes.
- Hvis du velger automatisk godkjenning av endringer og fjerning av kommentarer, beholdes innsatt tekst og slettet tekst fjernes. Krav om fullført gjennomgang har forrang.
- **Aktiver kontrollert DOCX-eksport** gir mulighet for eksport med mal for metadata og endringslogg.

## Tilpass dokumentoversikten

Under **Generelt → Dokumentmetadata** velger du om eksterne lenker og notater skal vises. Det som er registrert, beholdes når feltet skjules.

![Dokumentmetadata med brytere for eksterne lenker og notater](metadata.png "Synligheten kan endres uten at eksisterende lenker og notater slettes.")

Under **Dokumenthandlinger** finner du valgene for direkte publisering, knapperekkefølge og hvilke handlinger som vises i oversikten.

![Dokumenthandlinger med direkte publisering, lagreknapper og retur til startstatus](document-actions.png "Forhåndsvisningen viser rekkefølgen. Den siste lagreknappen er hovedhandlingen.")

- **Tillat direkte publisering** gjør **Lagre og publiser** tilgjengelig i dokumentoversikten og prosessredigeringen. Med valget av kan du lagre utkast der.
- **Gå tilbake til startstatus ved lukking** avgjør om prosessen går tilbake til start eller blir i sluttstatus etter publisering. I begge tilfeller publiseres dokumentet.
- Skal brukerne starte en høring eller revisjon, kontroller både knappene og [tilknyttede arbeidsflyter](../linked-workflows/#documents).

Lagre og opprett et testdokument. Kontroller dokumenttype, mappe og tilgjengelige handlinger. Sjekk særlig at lagreknappen som er fremhevet, er den forfatterne forventer.
