---
title: "Tildel en brukertype eller en direkte tillatelse"
linkTitle: "Typer og tillatelser"
description: "Knytt en brukertype til riktig avdeling og vurder om personen trenger en egen tillatelse i tillegg."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
tags: ["Brukere","Tillatelser","Administrasjon"]
preview_image: "assign.png"
weight: 3
group: 0
search_terms: ["Tildel en brukertype", "Endre brukertype"]
---

[Slå opp systemtillatelser](../../../references/permissions/) før du [tildeler en rolle til brukeren](../../permissions/assign/). For enkelte roller må vi i QM+ [aktivere en modul for virksomheten](../../permissions/assign/#modules).

## Gi Sam en rolle i én avdeling {#assign}

1. Åpne Sams profil under [Brukere](https://qmplus.app/module/admin/user-management/users) og velg **Typer & tillatelser**.
2. Velg **Legg til avdeling** under **Tilordne typer**. Hvis det allerede finnes en tom rad, fyller du ut den først.
3. Velg avdeling og brukertypen *Rapportleser*. Bruk en ny rad for neste tilknytning. En brukertype som allerede er valgt i avdelingen, kan være utelatt fra listen.
4. Velg **Lagre**. Åpne profilen igjen og kontroller at brukertypen er knyttet til riktig avdeling.

![Tilordne typer med valg av avdeling og brukertype](assign.png "Hver rad knytter en brukertype til en avdeling. Sjekk begge feltene.")

Hvis en rad er låst, kan tilknytningen komme fra en ekstern katalog eller ligge utenfor [brukertypene du kan tildele](../../user-types/filters/#assignable). Velg **Prøv igjen** hvis listen ikke ble lastet inn.

## Gi én person en ekstra tillatelse {#direct}

Tenk deg at *Alex Example* trenger *Månedsrapporter* uten de andre innstillingene i *Rapportleser*. Åpne profilen til Alex, velg **Typer & tillatelser** og bla ned til **Tillatelser**. Velg **Konfigurer tillatelser**, søk etter rollen og merk den. Lagre valget, sjekk eventuelle avdelingsinnstillinger for rollen og lagre profilen.

Åpne [rolletilknytningene](../../permissions/associations/) og sammenlign kontoene. Sam skal vises via brukertypen og Alex med en direkte tildeling. Selv om du fjerner en direkte tildeling, kan brukeren fortsatt ha samme rolle via en brukertype.

[Hvorfor kan samme person ha ulike menyer i to avdelinger?](../../../explanation/user-types/)
