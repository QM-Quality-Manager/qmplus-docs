---
title: "Fire eksempler fra en skole"
linkTitle: "Praktiske eksempler"
description: "Bruk ulike utfall for den samme feilmeldingen til å kontrollere at arbeidsflyten passer i praksis."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Eksempler", "Avviksbehandling", "Tiltak", "Testing"]
preview_image: graph.png
weight: 14
group: 3
---

En ansatt melder fra om en løs håndløper. Bruk en ny [testmelding](../use/) for hvert eksempel. I den utvidede arbeidsflyten har du fem statuser, seks overganger og én dialog.

## 1. Feilen er allerede rettet

Vaktmesteren har festet håndløperen. Det trengs ikke et eget tiltak.

Velg *Start behandling* og deretter *Lukk saken*. Sjekk at ingen av overgangene ber om en begrunnelse for avvisning.

> **Forventet vei**
> Ny → Til behandling → Lukket.

## 2. To ansatte har meldt samme feil

Den første meldingen er allerede under behandling. Du vil avslutte duplikatet uten å telle det som en gjennomført reparasjon.

Velg *Avvis*. Prøv først **Avbryt**. Status skal fortsatt være *Ny*. Velg *Avvis* på nytt, skriv hvilken melding som følges opp og fullfør. [Slik lager du dialogen](../dialogs/).

> **Forventet vei**
> Ny → Avvist. Den opprinnelige saken behandles videre for seg.

## 3. Reparasjonen må bestilles

Eiendomsavdelingen skal reparere håndløperen. Skolen vil kontrollere resultatet.

1. Velg *Start behandling → Planlegg tiltak*.
2. Kontroller at meldingen står i *Tiltak* og at det er opprettet et eget tiltak med status *Nytt tiltak*.
3. Lukk tiltaket når reparasjonen er utført. Med **Behold kun som referanse** står meldingen fortsatt i *Tiltak*.
4. Kontroller arbeidet og velg *Tiltak gjennomført* på meldingen.

> **Forventet vei**
> Ny → Til behandling → Tiltak → Lukket. Hvis meldingen ble lukket i trinn 3, kontroller [valget for tilknyttet melding](../linked-workflows/).

## 4. Feilen kommer tilbake

Håndløperen sitter løst igjen etter at saken er lukket.

Velg *Gjenåpne* på den lukkede saken. Se etter *Planlegg tiltak* og *Lukk saken* i *Til behandling*. Kontroller at statushistorikken viser både lukking og gjenåpning.

> **Forventet vei**
> Lukket → Til behandling. Hvis handlingen mangler, [kontroller overgangen fra Lukket](../transitions/#reopen).

## Sammenlign resultatene

Se på samme fire veier i **Diagram**. I diagrammet ser du hvilke veier som finnes. På testsakene ser du hvilke valg saksbehandleren faktisk får, hvilke dialoger som åpnes og hvilke varsler som kommer fram.
