---
title: "Velg standard tidssone for virksomheten"
linkTitle: "Tidssone"
description: "Velg en by, kontroller en dokumentdato og finn ut hvorfor en mottaker kan se et annet klokkeslett."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Generelle innstillinger","Tidssone","Dokumenter","Varsler"]
preview_image: "zone.png"
weight: 5
group: 1
---

## Velg region og by {#choose}

Velg **Standard tidssone** ut fra hvilke lokale datoer virksomheten bruker. For en norsk skole velger du *Europe/Oslo*. En tidssone knyttet til en by følger overgangene mellom sommer- og vintertid.

![Standard tidssone viser Europe/Oslo](zone.png "Feltet viser Europe/Oslo hvis ingen tidssone er oppgitt. Velg tidssonen eksplisitt når den har betydning for rapporteringen.")

1. Rull ned til **Standard tidssone** under **Brukersøk**.
2. Åpne listen og skriv en del av et bynavn. For et kontor i Storbritannia skriver du *London* og velger **Europe/London** i listen.
3. Kontroller at feltet viser både region og by. Velg **Lagre endringer**, åpne Generell på nytt og sjekk verdien.

![Søk på London med Europe/London i listen over forslag](choose-zone.png "Velg forslaget for å angi tidssonen. Det er ikke nok å skrive søketeksten.")

## Hvorfor datoer kan være forskjellige {#dates}

Et dokument ble oppdatert 15. januar kl. 23.30 UTC. I London er det fortsatt 15. januar. I Oslo er klokken 00.30 den 16. januar. Den samme oppdateringen kan derfor vises med to ulike datoer.

| Hvor ser du datoen? | Hvilken tidssone gjelder? |
| --- | --- |
| I en ny dokumenteksport | QM+ bruker virksomhetens tidssone for blant annet opprettelsesdato, siste oppdatering og neste revisjon. |
| I et varsel om tildelt tilgang til en sak | QM+ bruker først en gyldig tidssone på mottakerens konto, deretter virksomhetens tidssone og til slutt UTC. |

## Kontroller et avvik {#verify}

Eksporter samme dokumentversjon på nytt. Sammenlign det samme feltet i begge kopiene, gjerne et tidspunkt nær midnatt. Endring av standard tidssone kan påvirke datoen som vises. Tidligere nedlastede filer og utsendte meldinger beholder den opprinnelige teksten.

Hvis bare én mottaker melder om et avvik, finn ut hvilket varsel det gjelder, og sjekk mottakerens tidssone før du endrer innstillingen for alle. Gjelder feilen selve aktivitetsdatoen, [sjekk den planlagte forekomsten](../../activities/update/#scope).
