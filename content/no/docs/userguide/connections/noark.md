---
title: "Kontroller en eksport til NOARK5"
linkTitle: "Kontroller en eksport til NOARK5"
description: "Knytt et arkivoppsett til en bestemt eksport og kvittering."
weight: 9
group: 2
tags: ["Integrasjoner og synkronisering", "NOARK5", "Følg ett dokument til arkivet"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne NOARK5 i QM+](https://qmplus.app/module/admin/preferences/integrations). QM+ må ha aktivert den aktuelle modulen for virksomheten. [Sjekk modul og tillatelser](../../permissions/assign/#modules).

## Følg ett dokument til arkivet {#steps}

![NOARK5-oppsett med integrasjonstype, navn og rotadresse for API-et](screen-noark.png "Finn riktig arkivoppsett etter navn før du fyller inn adressen til mottakertjenesten.")

1. I **Integrasjoner → NOARK5** velger du oppsettet etter navn. Sjekk arkivtype, rotadresse for API-et og format mot mottakerarkivet. Fyll inn påloggingsopplysningene for dette oppsettet.
2. Kontroller metadatavalg etter type, kode og navn. Sjekk for eksempel at koden for den aktuelle posten tilhører riktig arkiv. Kontroller både modulen for eksternt arkiv og brukerens [tillatelser](../../permissions/).
3. Åpne dokumentet eller saken som skal arkiveres. Der eksport er tilgjengelig, kontrollerer du versjon, mål og metadata før du sender. Noter tidspunkt og referanse fra svaret.

## Kontroller resultatet {#check}

Finn posten i arkivet og sammenlign tittel, versjon og referanse. Ved avvist kode retter du koblingen. Mangler kvitteringen, sjekk arkivet og [feilloggen](../logs/) før du gjentar eksporten.
