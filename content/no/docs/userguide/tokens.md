---
title: "Administrator/API-tokens"
linkTitle: "API-tokener"
description: "Finn API-tokener og mobiløkter i den tidligere administratorvisningen."
lead: "Finn API-tokener og mobiløkter i den tidligere administratorvisningen."
weight: 25
draft: false
toc: true
date: 2020-10-06T08:48:57+00:00
lastmod: 2026-12-30
tags: ["API-token", "Mobiløkter"]
search_terms: ["Tokenoversikt", "Mobilbrukere"]
---

> [Åpne den nye veiledningen om tokener](../tokens-workspace/) for å opprette et API-token eller avslutte en mobiløkt. Se [Sikkerhet og pålogginger](../security/) hvis påloggingen mislyktes. [Slik kobler du til en MCP-klient](../tokens-workspace/connect/#koble-til-en-mcp-klient).

## Tokenoversikt

{{< zoomableImage src="images/tokens/tokens_3_no.png" caption="Oversikt over API-tokens" >}}

{{< zoomableImage src="images/tokens/tokens_5_no.png" caption="Oversikt over innloggede mobilbrukere" >}}

Du kan administrere to typer tokener.

| Tokentype | Beskrivelse |
| --- | --- |
| `API Tokens` | Tokens som brukes til å integrere med systemet fra eksterne applikasjoner eller kode. |
| `Mobile Users Logged In` | Viser tokens for mobilapplikasjonen, slik at du kan se mobilbrukere og tilbakekalle tilgang ved behov. |

> Hvert token er knyttet til en bruker og en brukertype. Dette gjør at du kan styre tilgang mer presist med tillatelser. Du kan for eksempel opprette et token som bare gir tilgang til avdeling A og som ikke har tilgang til å administrere brukere.

## Slette tokens

{{< zoomableImage src="images/tokens/tokens_7_no.png" caption="Slette flere mobilbrukertokens og tilbakekalle tilgang" >}}

Du kan slette tokener for å tilbakekalle tilgang for både `API Tokens` og `Mobile Users Logged In`. Du kan slette dem enkeltvis eller bruke avkrysningsboksen på venstre side for å velge flere oppføringer som skal slettes samtidig.

<span class="bookmark" id="undersøke-en-token" aria-hidden="true"></span>

## Undersøke et token

Når du klikker på et token, vises informasjon om tokenet. Skjermbildet er forskjellig avhengig av om det er et `API Token` eller et `Mobile Users Logged In Token`.

{{< zoomableImage src="images/tokens/tokens_6_no.png" caption="Visning av token for innlogget mobilbruker" >}}

Når du velger et `Mobile User Token`, vises følgende informasjon.

| Felt | Beskrivelse |
| --- | --- |
| `Brukernavn` | Brukernavnet som er knyttet til tokenet. |
| `E-post` | E-postadressen som er knyttet til tokenet. |
| `Avdeling` | Avdelingen tokenet er knyttet til. |
| `Brukertype` | Brukertypen tokenet er knyttet til. |
| `Sist aktiv` | Siste gang brukeren var aktiv. |
| `Utløpsdato` | Gjeldende utløpsdato for tokenet. |

{{< zoomableImage src="images/tokens/tokens_2_no.png" caption="API-tokenvisning" >}}

Visningen for `API Token` er litt annerledes fordi du normalt trenger tilgang til selve tokenstrengen.

| Felt | Beskrivelse |
| --- | --- |
| `Token Navn` | Navnet som ble angitt da tokenet ble opprettet. |
| `API Token` | Tokenstrengen som brukes til å kalle REST API. |
| `Tenant Id` | Kundens applikasjons-ID. |
| `Bruksbeskrivelse` | Grunnleggende tekst som forklarer hvordan tokenet brukes for å kalle REST API-endepunktene. |
| `Utløpsdato` | Den angitte utløpsdatoen for dette API-tokenet. |
| `Tilknyttet bruker` | Brukeren som brukes til å etablere tillatelser ved bruk av API-et. |
| `Avdeling og brukertype` | Kombinasjonen kontrollerer tilgang til data i systemet etter avdeling og brukertype. |

<span class="bookmark" id="opprette-en-ny-api-token" aria-hidden="true"></span>

## Opprette et nytt API-token

{{< zoomableImage src="images/tokens/tokens_1_no.png" caption="Opprette nytt token" >}}

Du kan opprette nye `API Tokens` for integrasjoner. Følgende felt må fylles ut.

| Felt | Beskrivelse |
| --- | --- |
| `Token Navn` | Navnet som skal brukes for tokenet. |
| `Utløpsdato` | Angi utløpsdatoen for tokenet. Anbefalt varighet er ikke lenger enn 12 måneder for ett token. |
| `Velg bruker` | Velg brukeren som skal brukes for tillatelseskontroll. |
| `Velg avdeling og brukertype` | Velg `Avdeling` og `Brukertype` som skal knyttes til dette tokenet. |

Når du klikker på "Lagre", opprettes et nytt API-token med en tilfeldig generert `token-streng`. Deretter kan du klikke på tokenet for å se detaljene.

> For å ivareta datasikkerhet bør tokenet bare få minimumstilgangene som er nødvendige for integrasjonen.
