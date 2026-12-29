---
title: "Bytt ut eller trekk tilbake et API-token"
linkTitle: "Bytte og sletting"
description: "Planlegg et bytte før tokenet utløper, eller fjern et token som har kommet på avveie."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Tokener", "API-tokener", "Utløpsdato", "Tilbakekalling"]
preview_image: "selected.png"
weight: 4
group: 2
---

Du kan se tilgangen og utløpsdatoen på et lagret token. Vil du endre en av dem, oppretter du et nytt token. En endring i virksomhetens grense for levetid gjelder nye tokener. Eksisterende tokener beholder utløpsdatoene sine.

## Bytt token før det utløper

1. Åpne raden *Ukesrapport* og kontroller konto, avdeling, brukertype og utløpsdato. Finn ut hvilke klienter som bruker tokenet.
2. [Opprett et nytt token](../create/) med et navn som skiller det fra det gamle, for eksempel *Ukesrapport 2027*.
3. Oppdater påloggingsinformasjonen i hver klient. Forhåndsvis rapporten med det nye tokenet og sjekk at dataene tilhører riktig avdeling.
4. Gå tilbake til **API nøkler**. Finn den **gamle** raden ut fra navn og utløpsdato. Velg papirkurven på raden og bekreft i vinduet **Bekreft sletting av token**.
5. Kontroller at den gamle raden er borte, og at den nye fortsatt vises. Sjekk neste planlagte kjøring.

Har det gamle tokenet allerede utløpt, starter du med å opprette et nytt. Klienten trenger den nye verdien for å fungere igjen.

## Hvis tokenet har kommet på avveie {#exposed}

Trekk tilbake tokenet så raskt som mulig med papirkurven på raden. Klienter som bruker det, trenger ny påloggingsinformasjon. Følg virksomhetens rutine for sikkerhetshendelser og sjekk hvor verdien er delt. [OWASP beskriver bytte og tilbakekalling](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html).

## Sjekk utvalget før du sletter {#selection}

> **Slett nøkkel** i verktøylinjen kan slette alle merkede tokener med én gang. Dette gjelder også når du bare har krysset av én rad. Kontroller antallet og radene før du velger knappen.

![En merket rad med antall valgte og knappen Slett nøkkel over tabellen](selected.png "Velg × ved antallet for å fjerne markeringen og få tilbake Søk og Ny.")

Skal du fjerne én oppføring, gir papirkurven på raden deg et eget bekreftelsestrinn. Skal du koble fra en telefon, bruker du [mobillisten](../mobile/).
