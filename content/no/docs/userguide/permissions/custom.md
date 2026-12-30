---
title: "Opprett og vedlikehold en egendefinert tillatelse"
linkTitle: "Egendefinerte tillatelser"
description: "Gi rollen et navn, velg hvor den er synlig og sjekk hvor den er brukt før du endrer status."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Tillatelser","Egendefinerte tillatelser","Administrasjon"]
preview_image: "new-role.png"
weight: 2
group: 0
---

## Opprett Månedsrapporter {#create}

1. Åpne [Tillatelser](https://qmplus.app/module/admin/user-management/permissions), velg **Egendefinerte tillatelser** og deretter **Ny**.
2. Skriv *Månedsrapporter* i **Tillatelsesnavn**. Har du valgt flere språk, bruker du flagget til å fylle ut de andre navnene. På engelsk bruker du *Monthly reports*.
3. Velg avdeling under **Avdeling og synlighet**. Med velgeren ved siden av avdelingen kan du ta med bare denne avdelingen eller også underavdelingene.
4. Velg **Opprett ny tillatelse** og søk etter rollen under **Aktiv**.

![Ny tillatelse med felt for navn og egne valg for synlighet og avdeling](new-role.png "Den lille velgeren ved siden av avdelingen avgjør om underavdelingene tas med.")

## Ta rollen i bruk {#use}

Når rollen er opprettet, kan du tildele den. Legg den til på [brukertypen Rapportleser](../../user-types/permissions/) eller [i en brukerprofil](../../users/access/#direct). Velg deretter samme rolle i tillatelsene for innholdet det gjelder, for eksempel et skjema. Kontroller tildelingen og innholdet hver for seg.

For å styre tilgangen til avvik kan du [velge rollen på et skjema og gi den til et team](../restrict-deviations/). Skjemaet og nye meldinger har egne innstillinger.

![Listen over egendefinerte tillatelser med rollen Månedsrapporter og infoikon](custom.png "Åpne raden for å redigere. Bruk infoikonet for å se tilknytningene.")

## Endre navn eller ta rollen ut av bruk {#status}

Velg raden, oppdater navn eller synlighet og velg **Rediger tillatelse**. Før du tar rollen ut av bruk, [sjekk hvor den brukes](../associations/). **Deaktiver** hindrer nye tildelinger til innhold. Eksisterende innhold som bruker rollen, er fortsatt begrenset. For å aktivere rollen igjen velger du **Inaktiv**, finner rollen og velger **Aktiver**.
