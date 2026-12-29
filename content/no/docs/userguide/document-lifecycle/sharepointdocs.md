---
title: "Kontroller tilknyttede SharePoint-dokumenter"
linkTitle: "Kontroller tilknyttede SharePoint-dokumenter"
description: "Finn riktig bibliotek og avklar hvilken side dokumentet kommer fra."
weight: 8
group: 2
tags: ["Dokumenter fra utkast til revisjon", "Eksterne kilder", "Følg én fil"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "user"
---

[Åpne Eksterne kilder i QM+](https://qmplus.app/module/admin/documents-hub/external-sources). QM+ må ha aktivert den aktuelle modulen for virksomheten. [Sjekk modul og tillatelser](../../permissions/assign/#modules).

## Følg én fil {#steps}

1. Åpne **Administrator → Dokumenter → Eksterne kilder**. Mangler fanen, sjekk tillatelse til å oppdatere integrasjoner og om en SharePoint-tilkobling er aktiv. Velg bibliotek etter område og navn.
2. Finn kildefilen. Sammenlign sti, filnavn, tilknyttet QM+-dokument og eventuelle feil. Samme filnavn i et annet bibliotek kan vise til en annen prosedyre.
3. Ved import kontrollerer du målmappen i QM+. Ved eksport sjekker du SharePoint-mappen, filformatene og koblingene til bibliotekskolonner i [tilkoblingsinnstillingene](../../connections/ms/).

## Kontroller resultatet {#check}

Sammenlign et kjent dokument i begge systemer etter synkronisering. Mangler metadata, sjekk skrivetilgang til kolonner og koblingsfeil før en eventuell ny overføring.
