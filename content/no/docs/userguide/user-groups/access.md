---
title: "Sjekk hvem som kan åpne et dokument"
linkTitle: "Arvet tilgang"
description: "Gå gjennom overordnede mapper og dokumenter med flere plasseringer. Finn årsaken når et dokument mangler på et dashbord eller via en lenke."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
tags: ["Brukergrupper","Dokumentmapper","Medlemskap"]
preview_image: "existing.png"
weight: 5
group: 1
---

## Én mappe eller flere nivåer? {#levels}

Anta at *HMS-rutiner* tillater *HMS-gruppen*. Undermappen *Planer for vernerunder* tillater *HMS-koordinatorer*. Åpne **Konfigurere** på undermappen og les både **Tillatte brukergrupper** og **Arvede krav**.

![Planer for vernerunder med HMS-koordinatorer valgt og HMS-gruppen arvet fra HMS-rutiner](existing.png "Den valgte gruppen gjelder her. Det arvede kravet kommer fra HMS-rutiner.")

En vanlig leser oppfyller gruppekravene ved å være medlem eller administrator i **minst én gruppe per begrenset mappe**. Eksempelet forutsetter aktive mapper og at leseren har nødvendige dokumenttillatelser.

Sammenlign de to nivåene i eksempelet med én mappe som tillater begge gruppene. Tabellen viser hvilke mapper hver leser kan åpne.

| Leserens grupper | Én mappe | To nivåer |
| --- | --- | --- |
| Bare HMS-gruppen | Mappen | Bare overordnet mappe |
| Bare HMS-koordinatorer | Mappen | Ingen |
| Begge grupper | Mappen | Begge |
| Ingen av gruppene | Ingen | Ingen |

En undermappe uten egne grupper følger fortsatt krav fra overordnede mapper. Vil du endre et arvet krav, åpner du mappen som er oppført under **Arvede krav**. Vurder også de andre undermappene før du lagrer.

## Et dokument ligger i to mapper {#placements}

En sjekkliste ligger både i *Planer for vernerunder* og i *Personalhåndbok*, som er uten gruppebegrensninger. Leseren må fortsatt oppfylle kravene fra *HMS-rutiner* og *Planer for vernerunder*. En ekstra lenke gir ikke alle tilgang.

QM+ sjekker **alle mappeplasseringer for gjeldende og publisert versjon**. Kan leseren åpne håndboken, men ikke se sjekklisten, bør du sammenligne plasseringene for sist lagrede og sist publiserte versjon. Kravene følger dokumentet til [dokumentdashbord](../../document-dashboards/preview/), søkeresultater, snarveier og direkte lenker.

Tenk deg at Sam går ut av gruppen. En lagret lenke til sjekklisten peker fortsatt på samme dokument. Hvis gruppen var den eneste som ga Sam tilgang til en av mappene, får Sam ikke lenger åpnet dokumentet via lenken. Sam kan fortsatt stå på en [høring som ble opprettet tidligere](../reviews/#send), fordi høringen har sin egen deltakerliste.

## Undersøk et dokument som mangler {#check}

1. Finn ut hvilken avdeling leseren står i. Kontroller status og synlighet for mappene på hvert nivå.
2. Sjekk dokumentets egne tillatelser og alle mappeplasseringer. Finn minst én aktiv gruppe leseren er medlem eller administrator i på hvert nivå med begrensninger.
3. Kontroller lagrede navn eller [filtrene i spørringen](../query/#match). En deaktivert gruppe oppfyller ikke lenger et krav. En ny gruppe med samme navn er en egen gruppe.
4. Be leseren åpne mappen og deretter dokumentet på nytt. Hvis bare en dashbordkomponent mangler, sjekker du [målgruppe og filtre](../../document-dashboards/preview/#missing).

At en systemadministrator eller QMPlus-superadministrator kan åpne dokumentet, sier ikke om en vanlig leser har tilgang.
