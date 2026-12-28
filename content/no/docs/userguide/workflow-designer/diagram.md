---
title: "Les og rediger arbeidsflytdiagrammet"
linkTitle: "Diagrammet"
description: "Følg pilene, undersøk én status om gangen og finn en manglende vei før noen tar arbeidsflyten i bruk."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Arbeidsflytdiagram", "Statuser", "Overganger"]
preview_image: graph.png
weight: 8
group: 1
---

## Finn verktøyene

Åpne **Diagram**. I en tom arbeidsflyt kan du velge **Ny status**. I en større arbeidsflyt kan du tilpasse visningen slik at du ser hele prosessen.

![Diagrammets verktøylinje med oppretting, zoom, statusforklaring og Vis inaktive](toolbar.png "Pek på et ikon for å lese hva det gjør. De tre første oppretter en status, en overgang eller en dialog.")

Velg **Vis inaktive** når du leter etter eldre elementer. Valget endrer bare visningen. Bruk **Struktur** for å aktivere et element igjen.

## Undersøk en status

Velg boksen *Til behandling*. I den utvidede arbeidsflyten skal detaljpanelet vise to inngående og to utgående overganger. *Start behandling* og *Gjenåpne* fører inn. *Lukk saken* og *Planlegg tiltak* fører ut.

![Valgt status Til behandling med to inngående og to utgående overganger](inspect.png "Hvis en arbeidsstatus mangler utgående overganger, bør du undersøke hvordan saken skal komme videre.")

Velg **Rediger status** for å endre navn, gruppe eller farge.

## Undersøk en overgang

Velg pilen *Avvis*. Kontroller at ruten er *Ny → Avvist* og at dialogen er *Begrunnelse for avvisning*. Velg **Rediger overgang** hvis målet eller dialogen er feil.

![Detaljpanelet for Avvis med rute og tilknyttet dialog](inspect-route.png "Kontroller både retningen og dialogen. To piler kan ha samme navn.")

## Gjør en siste gjennomgang

Følg én sak om gangen fra start. Finn en vei til lukking, en til avvisning og en tilbake fra lukket status dersom dere bruker gjenåpning. Kontroller at en alternativ vei ikke hopper over en begrunnelse dere trenger.

Endrer du diagrammet, ser du den samme endringen i **Struktur**. [Sjekk hva som lagres i sidepanelet](../workspace/) før du redigerer en arbeidsflyt som allerede er i bruk.
