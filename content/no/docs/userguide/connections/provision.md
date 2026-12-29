---
title: "Motta brukere via SCIM eller API for provisjonering"
linkTitle: "Motta brukere via SCIM eller API for provisjonering"
description: "Velg tilkoblingen avsendersystemet bruker og sjekk hva den kan endre."
weight: 6
group: 1
tags: ["Integrasjoner og synkronisering", "SCIM / provisjonering", "Koble innkommende felt"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne SCIM / provisjonering i QM+](https://qmplus.app/module/admin/preferences/integrations). QM+ må ha aktivert den aktuelle modulen for virksomheten. [Sjekk modul og tillatelser](../../permissions/assign/#modules).

## Koble innkommende felt {#steps}

![SCIM-oppsett med kobling av brukertyper og standardvalg](screen-provision.png "Sammenlign innkommende brukertype med QM+-typen ved siden av. Sjekk standardvalget for verdier uten treff.")

1. Åpne integrasjonen som samsvarer med avsenderen. Velg **SCIM** for en identitetsleverandør som sender SCIM-data. Velg **Provisjonering** når avsenderen bruker API-et for provisjonering i QM+.
2. For SCIM finner du feltene som angir brukertype og avdeling. Sjekk hva som skjer hvis en verdi mangler. Sammenlign standardvalget med tilgangen en ny ansatt skal ha.
3. For provisjonering sjekker du synkronisering av brukere og avdelinger hver for seg. Sett opp avsenderen med adressen og tilgangstokenet for denne tilkoblingen. Del tokenet via virksomhetens løsning for hemmeligheter.

## Kontroller resultatet {#check}

Følg første avdeling og én ansatt med ekstern identifikator i [Systemprovisjonering](../sync/). Kommer avdelingen inn uten brukeren, sjekk valget for brukere, identifikatoren og koblingen til brukertype.
