---
title: "Velg felles tillatelser og dashbord"
linkTitle: "Felles tillatelser"
description: "Legg til en rolle på brukertypen, se hvem som arver den og finn ut hvordan endringer på dashbordet lagres."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Brukertyper","Dashbord","Administrasjon"]
preview_image: "new-type.png"
weight: 2
group: 1
---

[Slå opp systemtillatelser](../../../references/permissions/) før du [tildeler en rolle til brukertypen](../../permissions/assign/). For enkelte roller må vi i QM+ [aktivere en modul for virksomheten](../../permissions/assign/#modules).

## Legg til Månedsrapporter {#roles}

1. Åpne *Rapportleser* i [Brukertyper](https://qmplus.app/module/admin/user-management/usertypes). Bla ned til **Tillatelser** i **Oversikt** og velg **Konfigurer tillatelser**.
2. Søk etter *Månedsrapporter*. Sjekk om rollen er en systemtillatelse eller en egendefinert tillatelse. Hvis den egendefinerte rollen mangler, [sjekk status og avdeling](../../permissions/custom/).
3. Merk rollen. Kontroller antall valgte roller og velg **Lagre** i vinduet. Se over rollene på brukertypen og lagre selve brukertypen.
4. Åpne [rolletilknytningene](../../permissions/associations/) for *Månedsrapporter*. Se etter *Rapportleser* under **Brukertyper** og Sam under **Brukere** når typen er tildelt.

## Hvis bare én person trenger en endring {#individual}

Endrer du den felles brukertypen, berører det alle som bruker den. Trenger Alex en ekstra rolle som de andre rapportleserne ikke skal ha, kan du [tildele den direkte i profilen til Alex](../../users/access/#direct).

## Tilpass dashbord etter lagring {#dashboards}

Åpne en lagret brukertype igjen for å se **Dashboards**. Velg dashbordet du vil tilpasse. Lagre innstillingene for dashbordet og komponentene i hvert sitt redigeringsvindu. Oppsettet lagres automatisk når du flytter eller endrer størrelsen på en komponent. Gå tilbake til **Oversikt** eller **Finkornede tillatelser** for å lagre selve brukertypen.

[Lag et felles dashbord](../../user-type-dashboards/) eller [sammenlign alle 21 komponentene](../../user-type-dashboards/components/).
