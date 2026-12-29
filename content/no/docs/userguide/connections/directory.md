---
title: "Hent brukere fra en katalog"
linkTitle: "Hent brukere fra en katalog"
description: "Se hvordan en oppføring i katalogen blir til en konto med avdeling i QM+."
weight: 5
group: 1
tags: ["Integrasjoner og synkronisering", "Katalogsynkronisering", "Følg én kjent ansatt"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne Katalogsynkronisering i QM+](https://qmplus.app/module/admin/preferences/integrations). QM+ må ha aktivert den aktuelle modulen for virksomheten. [Sjekk modul og tillatelser](../../permissions/assign/#modules).

## Følg én kjent ansatt {#steps}

![LDAP-innstillinger med serveroppsett, synkroniseringstid og testfane](screen-directory.png "Se gjennom serveren i innstillingsfanen. Bruk testfanen for å kontrollere tilkoblingen.")

1. For **LDAP** kontrollerer du server, søkebase, filter og søkeomfang. Et søk på ett nivå kan for eksempel utelate en ansatt i en underenhet.
2. For **Microsoft Graph** sjekker du hvilken Microsoft-katalog applikasjonen er koblet til og hvilke filtre som inkluderer den ansatte. Sammenlign kildeidentifikatoren med eksisterende QM+-bruker før du endrer koblingen.
3. Gå gjennom attributter, avdelingsregler og tildeling av brukertyper. Følg avdelingsverdien fra katalogen til forventet [avdeling](../../departments/) og [brukertype](../../user-types/).

## Kontroller resultatet {#check}

Søk etter personen under Brukere etter neste synkronisering. Mangler personen, sjekk utvalg, identifikatorer og eventuelle [resultater](../sync/) i den rekkefølgen. Er avdelingen feil, sjekk avdelingskoblingen før du oppretter en ny konto.
