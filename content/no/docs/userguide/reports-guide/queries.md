---
title: "Lag en rapportspørring og eksporter rader"
linkTitle: "Lag en rapportspørring og eksporter rader"
description: "Finn åpne meldinger med høy prioritet og tilhørende frister."
weight: 3
group: 0
tags: ["Rapporter og status", "Rapportspørringer", "Velg feltene"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "user"
---

[Åpne Rapportspørringer i QM+](https://qmplus.app/module/report/query).

## Velg feltene {#steps}

![Spørringsbygger med sakstype over feltvelgeren](screen-queries.png "Velg sakstype først. Den avgjør hvilke felt du kan velge i radene under.")

1. Opprett en spørring under **Rapporter → Rapportspørringer**. Kall den *Hastesaker ved skolene*. Velg Meldinger som sakstype. Ta med referanse, avdeling, ansvarlig, prioritet og frist der de finnes.
2. Bruk **OG** mellom prioritet og avdeling. For å inkludere én av to skoler legger du skolene i en egen **ELLER**-gruppe innenfor utvalget.
3. Undersøk **Resultater**. Kontroller en rad som skal være med, og at en melding med lav prioritet ved samme skole mangler. Tilpass kolonnene, lagre og åpne spørringen igjen.

## Kontroller resultatet {#check}

Bruk Excel eller CSV for utvalget. Kontroller overskrifter, datoer og antall rader før deling. Utelat følsomme kolonner hvis mottakeren bare trenger antall.
