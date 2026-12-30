---
title: "Velg hvilke avdelinger kalenderen skal gjelde for"
linkTitle: "Synlighet i avdelinger"
description: "Sammenlign de fem valgene for synlighet med et eksempel fra en kommune, en skole og en driftsavdeling."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
tags: ["Kalendere","Avdelinger","Synlighet"]
preview_image: "visibility.png"
weight: 3
group: 0
---

## Start i avdelingen som administrerer kalenderen {#owner}

Tenk deg at [avdelingsstrukturen](../../departments/create/#child) har tre nivåer. Under *Demokommune* ligger *Nord skole*, og under skolen ligger *Drift*. Nord skole er en direkte underavdeling av Demokommune. Drift ligger to nivåer under kommunen.

Velg blyanten ved *Vernerunder* i [Administrator → Kalendere](https://qmplus.app/module/admin/calendar). Velg *Demokommune* som **Avdeling** og åpne **Synlighet**. Tabellen viser hvilke avdelinger hvert valg er ment å omfatte i eksemplet.

Skal Drift se kalenderen sammen med Nord skole? Velger du bare direkte underavdelinger av Demokommune, stopper utvalget ved Nord skole. For å få med Drift må synligheten nå ett nivå til. Ta også stilling til om selve kommunen skal se kalenderen.

## Sammenlign de fem valgene {#options}

| Synlighet | Avdelinger som omfattes |
| --- | --- |
| Denne avdelingen | Bare Demokommune |
| Dette og direkte underordnede avdelinger | Demokommune og Nord skole |
| Denne og underordnede avdelingen | Demokommune, Nord skole og Drift |
| Direkte underordnede avdelinger | Bare Nord skole |
| Underordnet avdeling | Nord skole og Drift |

![Nedtrekkslisten Synlighet med fem valg for avdeling og underavdelinger](visibility.png "Direkte betyr ett nivå ned. Velg Denne og underordnede avdelingen for å ta med alle skolene og avdelingene under dem.")

Gjør valget og trykk på **Lagre Endringer**. Hvis bare Nord skole og avdelingene under skolen trenger en egen kalender, velger du *Nord skole* som **Avdeling** og **Denne og underordnede avdelingen** som **Synlighet**.

## Kontroller resultatet {#verify}

Åpne [Aktivitetsplan](../plan/#show) fra en avdeling som skal se kalenderen. Har du tilgang til flere avdelinger, kan du også sjekke et annet nivå. Listen i Administrator kan vise kalendere som tilhører andre avdelinger. Du kan derfor ikke avgjøre hva en kollega ser, bare ved å finne raden der.

> **Sjekk direkte underavdelinger spesielt.** Med valget **Direkte underordnede avdelinger** kan kalenderen mangle i listen hos underavdelingen. Kontroller dette fra underavdelingen. Hvis kalenderen mangler, oppgi kalendernavnet, den overordnede avdelingen og den berørte underavdelingen til administratoren.

Bruk [bryteren i Aktivitetsplan](../plan/#show) for å endre din egen visning. Bruk [filteret i listen](../find/#filter) for å velge hvilke avdelinger du søker i.
