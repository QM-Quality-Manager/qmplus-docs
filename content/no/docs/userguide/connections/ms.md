---
title: "Kontroller en Microsoft 365-tilkobling"
linkTitle: "Kontroller en Microsoft 365-tilkobling"
description: "Finn tjenesten som håndterer møtelenken, kalenderavtalen eller dokumentet."
weight: 8
group: 2
tags: ["Integrasjoner og synkronisering", "Microsoft 365", "Følg resultatet du forventer"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne Microsoft 365 i QM+](https://qmplus.app/module/admin/preferences/integrations). QM+ må ha aktivert den aktuelle modulen for virksomheten. [Sjekk modul og tillatelser](../../permissions/assign/#modules).

## Følg resultatet du forventer {#steps}

![SharePoint-oppsett med område, synkroniseringsretning og mappevalg](screen-ms.png "Bruk adressen til området øverst og kontroller målmappen før du lagrer.")

1. Under **Integrasjoner** sjekker du kortet for Microsoft-tjenesten og [OAuth-tilkoblingen](../sso/). Kontroller hvilken Microsoft-konto og virksomhet som brukes. Kalender, Teams og SharePoint kan aktiveres hver for seg.
2. For Kalender sammenligner du tidspunkt og tidssone for én aktivitet med avtalen i riktig postkasse. For Teams kontrollerer du møtelenken i invitasjonen og hvilken konto som kan åpne den.
3. For SharePoint åpner du tilkoblingen og finner området og dokumentbiblioteket. Sjekk synkroniseringsretning, filformater og hvilke listekolonner som er koblet under **Metadata**. Lagre og sjekk et [tilkoblet dokument](../../document-lifecycle/sharepointdocs/).

## Kontroller resultatet {#check}

Hvis filen vises uten at endringer kommer frem, sammenlign retningen med siden du redigerte på. Kontroller skrivetilgang, filtype og kolonner før du endrer hele tilkoblingen.
