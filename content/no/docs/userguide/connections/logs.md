---
title: "Undersøk en feil i en integrasjon"
linkTitle: "Undersøk en feil i en integrasjon"
description: "Finn feilen som hører til ett forsøk og samle nyttige opplysninger til brukerstøtte."
weight: 3
group: 0
tags: ["Integrasjoner og synkronisering", "Feillogger", "Finn riktig hendelse"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne Feillogger i QM+](https://qmplus.app/module/admin/preferences/logs).

## Finn riktig hendelse {#steps}

![Feillogger med integrasjonstype og datofiltre](screen-logs.png "Bruk filtrene øverst til å finne tjenesten og tidspunktet for forsøket.")

1. Noter klokkeslett, tidssone, tjeneste og hva du forsøkte å gjøre. Velg aktuell feiltype i **Innstillinger → Feillogger**. Mangler fanen, sjekk tilgangen til å oppdatere integrasjoner.
2. Avgrens søket til tjenesten eller referansen. Sammenlign tidspunktet med forsøket ditt. Åpne detaljene og se om feilen gjelder innlogging eller behandling av én oppføring.
3. Sjekk mottakeren før du prøver igjen. Ved synkronisering finner du operasjonen i [Systemprovisjonering](../sync/). Et tidsavbrudd kan bety at utfallet er uavklart.

## Kontroller resultatet {#check}

Hvis du trenger hjelp, oppgi virksomhet, tidspunkt, referanse, forventet resultat og hva som skjedde. Fjern token, personopplysninger og meldingsinnhold fra utdrag du deler.
