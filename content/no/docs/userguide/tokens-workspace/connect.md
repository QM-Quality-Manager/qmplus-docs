---
title: "Velg riktig verdi for integrasjonen"
linkTitle: "Koble til en klient"
description: "Finn ut hva du skal kopiere fra det lagrede tokenet ut fra hvordan klienten logger inn."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Tokener", "API-tokener", "Integrasjoner", "MCP", "SCIM"]
preview_image: "mcp.png"
weight: 3
group: 1
---

Stans eventuell skjermdeling før du åpner tokenet. Velg navnet på det lagrede tokenet under [API nøkler](https://qmplus.app/module/admin/security-hub/tokens). Sjekk avdelingen og utløpsdatoen.

## Finn verdien klienten ber om

| Klienten ber om | Det du bruker i QM+ |
| --- | --- |
| Et bearer-token, for eksempel i en SCIM-klient | Velg **Kopier bearer-token** under **Nøkkelinformasjon**. Verdien inneholder allerede både tenant-ID og API-token. |
| To separate HTTP-headere | Utvid **API-token og HTTP-headere**. Bruk verdien fra **API Nøkel** for `auth-token` og **Tenant Id** for `auth-tenant-id`. Hent begge fra samme side. |
| En MCP-serveradresse og et bearer-token | Bruk ressursadressen under **Koble til en KI-klient med MCP** og bearer-tokenet fra denne siden. |

Bruk klientens felt for hemmelige verdier. Hold tokenet utenfor skjermbilder, supportsaker og e-post. Har du delt verdien ved et uhell, bør du [trekke tilbake tokenet](../replace/#exposed). Les mer i [OWASPs råd om håndtering av hemmelige verdier](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html).

## Koble til en MCP-klient

Vi i QM+ må ha [aktivert MCP for virksomheten](../../permissions/assign/#modules). Verken et API-token eller en tildelt rolle aktiverer MCP.

![Kortet MCP-server med aktiv bryter under Preferanser og Integrasjoner](mcp.png "Åpne kortet MCP-server for å se tilkoblingsinformasjon. Bryteren viser om integrasjonen er aktiv.")

1. Se under **Koble til en KI-klient med MCP**. Hvis du får beskjed om å lagre først, er du fortsatt i skjemaet for å opprette tokenet.
2. Følg instruksjonene for klienten din hvis de vises. Hvis du ser et adressefelt, fyller du inn hele ressursadressen fra **Administrator → Preferanser → [Integrasjoner](https://qmplus.app/module/admin/preferences/integrations) → MCP-server**. Hold tokenet utenfor selve adressen.
3. Velg **Prøv igjen** hvis innstillingene ikke kunne lastes. Hvis serveradressen mangler eller serveren er utilgjengelig, kan du velge **Åpne integrasjonsinnstillinger** hvis knappen vises. Du kan også be den som administrerer MCP-serveren, sjekke adressen og tilgjengeligheten.

## Kontroller tilkoblingen

Forhåndsvis ukesrapporten med data du vet at brukeren kan lese. Sjekk at rapporten viser riktig avdeling og de forventede oppføringene. Får du andre data enn forventet, sammenligner du den valgte tilgangen med rettighetene rapporten krever. En MCP-klient bruker også kontoens gjeldende [MCP-tilgang (ID 1904)](../../../references/permissions/#role-1904).

Hvis klienten ikke får logget inn, sjekker du utløpsdatoen og hvilken verdi du kopierte. Trenger du en annen tilgang, kan du [opprette et nytt token](../replace/).
