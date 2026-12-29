---
title: "Sett opp enkel pålogging med OAuth"
linkTitle: "Sett opp enkel pålogging med OAuth"
description: "Koble identiteten fra leverandøren til riktig bruker i QM+."
weight: 4
group: 1
tags: ["Integrasjoner og synkronisering", "OAuth / SSO", "Konfigurer og test én konto"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne OAuth / SSO i QM+](https://qmplus.app/module/admin/preferences/integrations). QM+ må ha aktivert den aktuelle modulen for virksomheten. [Sjekk modul og tillatelser](../../permissions/assign/#modules).

## Konfigurer og test én konto {#steps}

![OAuth-oppsett med tomt leverandørskjema og markerte obligatoriske felt](screen-sso.png "De markerte feltene trenger verdier fra leverandøren. Kontroller katalog og applikasjon før du fyller dem ut.")

1. Åpne **OAuth**. Sjekk returadressen for QM+-miljøet i appregistreringen hos leverandøren. For Microsoft Entra ID bruker du klient-ID for applikasjonen og leier-ID for katalogen.
2. Under leverandørtilkoblingen fyller du inn endepunktene for autorisasjon og token for katalogen, klientopplysninger og eventuell adresse til signeringsnøkler. Skriv selve hemmeligheten i feltet for klienthemmelighet. Angi tilganger og varighet under tilgang og økt.
3. Velg identitetskilde og profilfelt under brukerkobling. Returnerer feltet en e-postadresse, sammenlign med **E-post** først. Legg bare til reservefelt der samme verdi identifiserer samme person. Du kan prioritere inntil tre ulike felt.

## Kontroller resultatet {#check}

Lagre og prøv i en egen nettleserøkt mens administratorøkten er åpen. Kontroller navn og avdeling før du endrer [påloggingsvalg](../../organisation-settings/secsettings/). Godtar leverandøren påloggingen uten at QM+ finner brukeren, sammenlign profilfeltet med kontoen og gjenopprett tidligere rekkefølge ved behov.
