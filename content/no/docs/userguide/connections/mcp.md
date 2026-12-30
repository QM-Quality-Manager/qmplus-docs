---
title: "Koble til en MCP-klient"
linkTitle: "Koble til en MCP-klient"
description: "Velg mellom innlogging i nettleseren og et eksisterende API-token for en klient som støtter Model Context Protocol."
weight: 2
group: 0
search_terms: ["MCP", "MCP-server", "Koble til MCP"]
tags: ["Integrasjoner og synkronisering", "MCP-server", "Sett opp klienten for virksomheten"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne MCP-server i QM+](https://qmplus.app/module/admin/preferences/integrations). QM+ må ha aktivert den aktuelle modulen for virksomheten. [Sjekk modul og tillatelser](../../permissions/assign/#modules).

Ber klienten deg logge inn i nettleseren? Følg trinnene nedenfor. Ber den om et API-token du allerede har, kan du gå rett til [opplysningene klienten trenger](../../tokens-workspace/connect/).

## Sett opp klienten for virksomheten {#steps}

![MCP-serverinnstillinger med bryter for endepunkt, adressenavn og tilkoblingsdetaljer](mcp.png "Kopier ressursadressen fra dine egne tilkoblingsdetaljer. Adressen i eksempelet er oppdiktet.")

1. Åpne **MCP-server**. Ved innlogging i nettleseren kontrollerer du endepunktet og adressenavnet. En administrator kan aktivere endepunktet og lagre et unikt navn med 1–63 små bokstaver, tall eller bindestreker. Start og avslutt med en bokstav eller et tall. Endrer du navnet, slutter gamle klientadresser å virke.
2. Kopier ressursadressen for MCP eller følg instruksjonene for klienten. Klienten bruker metadata og utstederadresse for å finne tjenestene. Hvis OAuth-serveren er utilgjengelig, kontakt QM+ selv om du fikk lagret innstillingene.
3. Logg inn og kontroller virksomhet, konto og hvilke tilganger klienten ber om. Bruk [veiledningen for token](../../tokens-workspace/connect/) hvis klienten bruker et eksisterende API-token. Hold tokenet unna ledetekster og skjermbilder.

## Kontroller resultatet {#check}

Be klienten finne et element du kan lese i QM+. Mangler elementet etter innlogging, sjekk kontoens MCP-tillatelse, godkjente tilganger og tilgang til selve elementet. API-tokenet er fortsatt gyldig hvis du fjerner den lokale klientregistreringen.
