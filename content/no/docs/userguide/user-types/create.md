---
title: "Opprett en brukertype for avviksteamet"
linkTitle: "Opprett en brukertype"
description: "Velg startside og tillatelser for avviksteamet. Tildel brukertypen til én person i riktig avdeling og kontroller tilgangen."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Brukertyper","Opprett brukertype","Tillatelser","Saksbehandling","Avdelinger","Startside"]
preview_image: "deviation-team.png"
audience: "admin"
tutorial: true
weight: 1
group: 0
search_terms: ["Hvordan oppretter jeg en brukertype", "Opprett brukertype", "Lag en brukertype"]
---

Sam og to kolleger skal behandle avvik i én avdeling. De skal starte på **Hjem**, finne meldinger og følge dem opp. Opprett *Avviksteam* én gang, prøv brukertypen med Sam og gi deretter de to andre samme oppsett.

[Hva er en brukertype?](../../../explanation/user-types/) Finnes typen allerede, kan du [tildele den i en avdeling](../../users/access/#assign).

## Sjekk hvem som trenger samme tilgang {#find}

Åpne [Brukertyper](https://qmplus.app/module/admin/user-management/usertypes) under **Administrator → Brukere og avdelinger**. Velg **Alle** og søk etter *Avviksteam*. Da får du også med inaktive brukertyper. Åpne et eventuelt treff og sjekk avdeling, tillatelser og filtre.

Endringer på en felles brukertype gjelder alle som bruker den. Hvis bare tre personer i en større gruppe skal behandle avvik, kan du gi de tre en egen brukertype. Har du allerede en som passer, kan du [gå rett til tildelingen](#assign).

## Velg navn, avdeling og startside {#create}

1. Velg **Ny**. Under **Oversikt** skriver du *Avviksteam* i **Navn** og *Følger opp avvik i denne avdelingen* i **Beskrivelse**.
2. Bruker dere flere språk, bytter du språk med flagget og fyller ut navnet på hvert valgte språk. Bruk *Deviation team* på engelsk.
3. Sjekk **Avdeling**. Avdelingen du står i, er forhåndsvalgt. Velg hvor brukertypen skal være tilgjengelig. Senere knytter du den til Sams avdeling på brukerprofilen.
4. Endre **Standard startside** fra **Dashbord** til **Hjem**. Startsiden bestemmer hvor Sam kommer inn. I neste trinn gir du Sam tilgang til siden.

![Ny brukertype med navnet Avviksteam, valgt avdeling og Hjem som startside](deviation-team.png "Sjekk avdelingen og startsiden sammen. Sam trenger riktig avdeling og tillatelse til å åpne Hjem.")

## Velg hva teamet skal kunne gjøre {#roles}

Velg **Konfigurer tillatelser → System** under **Oversikt**. Søk etter ett navn eller én ID om gangen. Les navnet før du krysser av. Søk på *80* kan også gi treff på lengre ID-er. Tøm søkefeltet mellom hvert søk. Valgene dine blir stående.

| Mål | Tillatelse | Sjekk dette |
| --- | --- | --- |
| Starte på Hjem | [Hjem · 80](../../../references/permissions/#role-80) | Samsvarer med startsiden du valgte. |
| Finne meldinger i arkivet | [Tilgang til Meldingsarkiv · 230](../../../references/permissions/#role-230) | Åpner meldingsarkivet. Hvilke meldinger Sam ser, avhenger også av tilgangen til den enkelte meldingen. |
| Behandle avvik | [Behandle meldinger · 55](../../../references/permissions/#role-55) | Gir også rett til å registrere på vegne av andre og opprette eller endre tiltak. Utelat den hvis Sam bare skal lese. |

![Behandle meldinger er valgt i rollevelgeren med tre valgte roller totalt](system.png "Søket på 55 gir ett treff. Knappen teller alle tre valgene på tvers av gruppene.")

1. Velg **Lagre (3 valgt)** i dette eksemplet. Sjekk de tre navnene på brukertypen. Antallet kan være annerledes hvis brukertypen allerede hadde tillatelser.
2. Skal teamet bare se bestemte skjemaer, åpner du **Finkornede tillatelser → Tilgjengelige skjemaer**. Et tomt felt gir ingen ekstra filtrering. Valg av skjema kan bare avgrense tilgangen brukerne allerede har. [Sjekk også filtre for arbeidsflyt, status og kategorier](../filters/#cases).
3. Velg **Lagre** øverst for å lagre selve brukertypen. Finn den igjen under **Aktiv** og åpne den. Sjekk startsiden og tillatelsene. Etter lagring kan du [tilpasse felles dashbord](../permissions/#dashboards).

Avgjør separat om teamet skal kunne lukke avvik. Sjekk i så fall [Lukk melding · 162](../../../references/permissions/#role-162) og om arbeidsflyten tillater overgangen. For enkelte tillatelser må [vi i QM+ aktivere en modul for virksomheten](../../permissions/assign/#modules).

## Gi Sam brukertypen og prøv den {#assign}

1. Åpne Sams profil under [Brukere](https://qmplus.app/module/admin/user-management/users) og velg **Typer & tillatelser → Tilordne typer**. Fyll ut en tom rad eller velg **Legg til avdeling**.
2. Velg Sams avdeling og *Avviksteam* på samme rad. Behold andre tildelinger. Velg **Lagre**, åpne profilen igjen og [kontroller tilknytningen](../../users/access/#assign).
3. Be Sam velge riktig avdeling med *Avviksteam* som aktiv brukertype. Sjekk at **Hjem** åpnes. Finn en vanlig testmelding som teamet skal kunne behandle i [Arkiv → Meldinger](https://qmplus.app/module/case/message). Åpne saken og se hvilke handlinger som er tilgjengelige uten å endre den.
4. Har du satt et filter, kan du også sjekke en sak som skal falle utenfor. Når resultatet stemmer, tildeler du brukertypen til de to andre.

## Hvis Sam får et annet resultat {#check}

- **Brukertypen mangler i listen.** Sjekk status, avdeling og om Sam allerede har brukertypen der. Se [hvilke brukertyper du kan tildele](../filters/#assignable).
- **Hjem åpnes, men Meldinger mangler.** Sjekk aktiv brukertype og tillatelse 230. Åpne brukertypen igjen for å se om du lagret både valgene og selve brukertypen.
- **Arkivet åpnes, men saken mangler.** Sjekk [datoene og avdelingen](../../case-handling/archive/) først. Sammenlign deretter Sams skjemaroller og saksfiltre med testsaken.

Skal bare teamet behandle nye avvik fra ett skjema? [Knytt en egendefinert rolle til skjemaet og brukertypen](../../permissions/restrict-deviations/).
