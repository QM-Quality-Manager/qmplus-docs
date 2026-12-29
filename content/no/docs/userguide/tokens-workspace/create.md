---
title: "Opprett et API-token for en ukesrapport"
linkTitle: "Opprett et API-token"
description: "Velg hvilken konto rapporten skal bruke, angi utløpsdato og kontroller avdelingen og brukertypen før du lagrer."
date: 2026-12-29
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
tags: ["Tokener", "API-tokener", "Brukertyper", "Utløpsdato"]
preview_image: "assign.png"
weight: 2
group: 1
---

Rapporten skal lese data for én avdeling. I eksemplet har Sam Demo brukertypen *Rapportleser* i *Demokommune*. Velg en kombinasjon i din virksomhet som gir rapporten den tilgangen den trenger.

## Gi tokenet et navn og en utløpsdato

![API-tokener ved siden av mobilfanen med Ny over listen](screen-tokens.png "Velg API-fanen før du åpner skjemaet for nytt token øverst til høyre.")

1. Gå til [Tokener](https://qmplus.app/module/admin/security-hub/tokens) og velg **API nøkler → Ny**. Hvis verktøylinjen viser antall merkede rader, fjerner du markeringen først.
2. Skriv *Ukesrapport* i **Nøkkel navn**. Har du flere rapporter, kan du ta med avdelingen eller formålet i navnet.
3. Kontroller **Utløpsdato**. Bruk den foreslåtte datoen eller velg en dato fram i tid. Hvis virksomheten har satt en grense for levetiden, ser du siste mulige dato under feltet.

![Opprett API-token med navnet Ukesrapport, utløpsdato og valg av bruker](create.png "I eksemplet er det ingen øvre grense for levetiden. Hos deg kan det stå en siste mulig utløpsdato.")

## Velg én kombinasjon

1. Velg **Velg brukere** under **Brukertilordning**. Finn kontoen, merk den og velg **Velg 1 bruker**.
2. Under **Velg avdeling og bruker type** velger du raden med både *Demokommune* og *Rapportleser*. Du må velge en rad selv om du bare ser én.
3. Hvis du bytter bruker, velger du avdeling og brukertype på nytt. Når du fjerner brukeren, forsvinner også det forrige valget.

![Sam Demo er valgt og raden Demokommune og Rapportleser er merket](assign.png "Raden du velger, avgjør hvilken av Sams tilganger integrasjonen bruker.")

## Lagre og kontroller resultatet

Velg **Lagre** når du er klar til å opprette tokenet. Etter lagring ser du navnet, tilgangen og **Nøkkelinformasjon**. Kontroller opplysningene før du [kobler til rapporten](../connect/).

Hvis **Lagre** er utilgjengelig, sjekker du navn, dato, bruker og valgt rad. Finner du ingen passende rad, sjekker du kontoens [brukertyper](../../users/access/#assign) i avdelingen. Hvis tokeninnstillingene ikke kunne lastes, åpner du siden på nytt.
