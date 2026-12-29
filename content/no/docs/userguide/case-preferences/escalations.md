---
title: "Sett opp og simuler en avansert eskalering"
linkTitle: "Sett opp og simuler en avansert eskalering"
description: "Sjekk når en forfalt sak får ny oppfølging og forklar hvilken regel som slo til."
weight: 5
group: 1
tags: ["Saksinnstillinger og varsling", "Eskaleringer", "Planlegg et eksempel med fristbrudd"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne Eskaleringer i QM+](https://qmplus.app/module/admin/workflow-hub/escalations). QM+ må ha aktivert den aktuelle modulen for virksomheten. [Sjekk modul og tillatelser](../../permissions/assign/#modules).

## Planlegg et eksempel med fristbrudd {#steps}

1. Åpne **Administrator → Arbeidsflyter og regler → Eskaleringer**. Lesetilgang lar deg se oppsettet. Redigering krever skrivetilgang eller systemadministratortilgang. [Saksbehandlerregelen](../../rules-workspace/rule-types/) avgjør hvem som kan ta over.
2. Velg utløser og sakstype i policyen. Start for eksempel med en forfalt melding, legg til et trinn for nærmeste leder og velg forsinkelse. Velg aktuell arbeidskalender hvis ventetiden følger arbeidstiden.
3. Valider og lagre utkastet. Sjekk koblingen til skolen, skjemaet eller arbeidsflyten og eventuelle konkurrerende prioriteter. Simuler en sak like før og etter terskelen. Sammenlign valgt policy, trinn, beregnet tid og mottaker.

## Kontroller resultatet {#check}

Når oppsettet skal gjelde, kontroller publisering og aktiv kobling. Ved uteblitt eskalering, les kjørehistorikken og begrunnelsen for avgjørelsen. Sjekk fridager, ledertilknytning og om eskalering er slått på for sakstypen.
