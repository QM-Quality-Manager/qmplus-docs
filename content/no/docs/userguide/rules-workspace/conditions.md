---
title: "Avgrens regelen til riktige saker"
linkTitle: "Saksegenskaper"
description: "Kombiner avdeling, skjema, kategori og prioritet. Finn ut hvilke meldinger som skal gi treff før du lagrer."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Regler", "Filtre", "Avdelinger", "Kategorier", "Prioritet"]
preview_image: filters.png
weight: 4
group: 1
---

HMS-ansvarlig skal bare bistå ved meldinger med høy prioritet fra én skole. Et filter på prioritet alene ville også tatt med meldinger fra andre skoler.

## Legg til et vilkår

Åpne en regel for saksbehandling eller varsling. Gå til **Saksegenskaper → Legg til filter**. Velg en egenskap og deretter verdiene som skal gi treff. Gjenta for hver egenskap.

![Menyen Legg til filter med Avdelinger, Skjemaer, Kategorier og Prioriteter](filters.png "Melding og Tiltak har alle fire filtrene. For de andre sakstypene kan du velge Avdelinger.")

| Filter | Hva bør du sjekke? |
| --- | --- |
| **Avdelinger** | Velg avdelingen saken skal registreres på. Test hver skole som skal være med. |
| **Skjemaer** | Velg skjemaet som brukes til å sende inn meldingen. Sjekk tittelen hvis flere skjemaer ligner på hverandre. |
| **Kategorier** | Åpne en kategorigruppe. Merk kategoriene som skal gi treff, og kontroller antallet som er valgt. |
| **Prioriteter** | Velg nivåene regelen skal gjelde for, for eksempel **Høy**. |

## Kombiner flere verdier

Alle egenskapene du har lagt til, må stemme. Innenfor én liste holder det at én av de valgte verdiene stemmer. En egenskap du utelater, avgrenser ikke regelen.

Velg for eksempel *Nord skole* og *Sør skole* under **Avdelinger**, og **Høy** under **Prioriteter**. Behold **Melding** som sakstype.

| Testmelding | Forventet resultat for denne regelen |
| --- | --- |
| Nord skole, Høy | Treff |
| Sør skole, Høy | Treff |
| Nord skole, Lav | Ingen treff. Prioriteten er en annen. |
| Sentraladministrasjonen, Høy | Ingen treff. Avdelingen er en annen. |

## Fjern eller endre et filter

Endre verdiene for å snevre inn regelen. Bruk **×** til høyre på filterraden for å fjerne hele vilkåret. Fjerner du avdelingsfilteret i eksemplet, vil meldinger med høy prioritet fra sentraladministrasjonen også gi treff.

Les hele regelen som én setning før du lagrer. «Ta med HMS-ansvarlig ved meldinger med høy prioritet fra Nord skole eller Sør skole.» [Prøv ett eksempel som skal gi treff og ett som skal falle utenfor](../simulate/) etter at du har lagret.
