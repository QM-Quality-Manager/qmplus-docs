---
title: "Velg riktig type arbeidsflytregel"
linkTitle: "Regeltyper"
description: "Velg hvem som skal ta imot meldinger, bistå i en sak, godkjenne et tiltak eller håndtere en eskalering."
date: 2026-12-28
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
search_terms: ["Godkjenner", "Godkjenn tiltak"]
tags: ["Regler", "Arbeidsflytregler", "Saksbehandlere", "Eskalering"]
preview_image: people.png
weight: 3
group: 1
---

Velg **Sakstype** først. Hvis du har både en avviksmelding og et tiltak for å rette feilen, må du avgjøre hvilken av dem regelen skal gjelde. Meldingen og utbedringen kan ha ulike saksbehandlere.

## Finn regeltypen som passer

| Hva skal regelen gjøre? | Sakstype | Regeltype |
| --- | --- | --- |
| Foreslå saksbehandlere ved registrering | Melding | **Tidlig saksbehandlere** |
| Ta med en ekstra saksbehandler underveis | Alle tilgjengelige sakstyper | **Ekstra saksbehandlere** |
| Finne en person som kan godkjenne tiltaket | Tiltak | **Godkjenn tiltak** |
| Finne en saksbehandler når saken eskaleres | Alle tilgjengelige sakstyper | **Saksbehandlere for eskalering** |
| Gi en ny melding en bestemt startstatus | Melding | **Overstyr saks status avhengig av kategori valgt** |

Du kan velge **Melding**, **Tiltak**, **Høring**, **Revisjon** og **Dokument**. Velg **Tiltak** for personen som skal godkjenne reparasjonen av rekkverket. **Godkjenn tiltak** finner mulige godkjennere. Godkjenneren tar selve avgjørelsen.

En eskaleringsregel finner personer. Se på innstillingene for eskalering i skjemaet eller arbeidsflyten for å finne ut når saken eskaleres. Bruk en [varslingsregel](../notifications/) hvis noen skal få beskjed når saken opprettes eller avsluttes.

## Skill mellom brukere og roller {#roles}

Bruk **Velg brukere** for å angi hvilke personer regelen skal finne. Med **Velg roller** kan du legge til roller som kan gjelde for saken. Kontroller rollene separat. En rolle alene fyller ikke ut det obligatoriske feltet **Brukere**.

Egne roller på en saksbehandlerregel kan erstatte standardrollene på et nytt avvik. [Sjekk tilgangen med to saksbehandlere etter fordeling](../../permissions/restrict-deviations/#verify).

## Sjekk også skjemaet

Skjemaet kan avgrense hvilke saksbehandlere som vises ved registrering. Finner simuleringen riktig person, men personen mangler i skjemaet? Se på innstillingene for tidlige og ekstra saksbehandlere i saksbehandlerfeltet. Sjekk også avdelingen og tilgangen til personen.

[Hvordan virker arbeidsflyt og regler sammen?](../../../explanation/workflow-and-rules/)
