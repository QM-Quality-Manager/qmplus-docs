---
title: "Egendefinerte tillatelser på skjemaer og meldinger"
description: "Hvilke roller får en ny melding? Sammenlign de to listene på skjemaet og se hva som skjer med en eldre sak."
tags: ["Egendefinerte roller", "Skjemaer", "Sakstilgang"]
search_terms: ["Tilpassede tillatelser", "Egendefinerte tillatelser", "Skjematilgangsroller", "Tillatelser for nye meldinger"]
lastmod: 2026-12-30
audience: "admin"
updated: true
date: 2020-10-06T08:48:57+00:00
draft: false
images: []
menu:
  docs:
    parent: "referanser"
weight: 100
toc: true
---

## Standardroller på en ny melding {#oversikt}

Under **Oversikt → Tillatelser** styrer den øverste listen, **Skjematilgangsroller**, hvem som kan bruke skjemaet. Bryteren **Legg til roller på meldinger ved opprettelse** bestemmer hvilken liste som gir nye meldinger standardroller.

| Bryter | Egendefinerte roller for nye meldinger | Standardroller fra skjemaet |
| --- | --- | --- |
| Av | Brukes ikke | Den øverste listen. Er den tom, får meldingen ingen roller fra skjemaet. |
| På | Én eller flere roller | Bare den nederste listen. |
| På | Tom | Ingen, selv om det står roller i den øverste listen. |

En [saksbehandlerregel med roller](../../userguide/rules-workspace/rule-types/#roles) som treffer, kan erstatte standardrollene. Endrer du listene senere, beholder tidligere saker rollene som er lagret på dem. Dagens skjematilgang kan fortsatt påvirke hvem som får åpne saken.

## Tillatelser som påvirker tilgangen {#globale-overstyringstillatelser}

### Skjemaer

[5 · Aksess Administrer skjemaer](../permissions/#role-5) åpner skjemaredigeringen. [53](../permissions/#role-53) gjelder registrering av meldinger. Det en administrator ser, sier derfor lite om hva en melder kan gjøre.

### Meldinger

| Tillatelse | Omfang |
| --- | --- |
| [57 · Se alle meldinger](../permissions/#role-57) | Gir bredt innsyn i meldinger på tvers av skjemaroller. Andre sakstyper har egne tillatelser. |
| [88 · Se andre brukeres saker](../permissions/#role-88) | Gir tilgang til andres saker der denne tillatelsen brukes. |

Ingen av tillatelsene garanterer at brukeren kan åpne alle saker. QMPlus sjekker rollene på saken før de generelle tillatelsene. Se [rekkefølgen på tilgangskontrollene](../case_access/) og [hvorfor meldere og saksbehandlere kan se ulike ting](../../explanation/form-and-case-access/).

Du kan [teste oppsettet med to saksbehandlere og samme nye melding](../../userguide/permissions/restrict-deviations/#verify).
