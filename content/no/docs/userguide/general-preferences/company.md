---
title: "Endre virksomhetsopplysninger og navn ved innlogging"
linkTitle: "Virksomhetsopplysninger"
description: "Velg riktig navnefelt, bruk hengelåsen og kontroller hva brukerne skal skrive etter et navnebytte."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Generelle innstillinger","Innlogging","Administrasjon"]
preview_image: "company.png"
weight: 2
group: 0
---

## Velg riktig felt {#fields}

Åpne **Generell → Virksomhetsopplysninger**. I eksempelet skriver de ansatte *demokommune* ved innlogging. Virksomhetens visningsnavn er *Demokommune*.

![Virksomhetsopplysninger med låst navn ved innlogging, visningsnavn og beskrivelse](company.png "De to feltene med stjerne er obligatoriske. Hengelåsen beskytter navnet de ansatte skriver ved innlogging.")

| Felt | Hva du kan endre |
| --- | --- |
| **Virksomhetsnavn ved innlogging** | Navnet brukerne skriver under **Organisasjon**. Obligatorisk, inntil 200 tegn. Navnet må være unikt også når du ser bort fra forskjellen mellom store og små bokstaver. |
| **Virksomhetens visningsnavn** | Overskriften som vises når [Innloggingstittel](../login/) er tom. Obligatorisk, inntil 200 tegn. |
| **Beskrivelse av virksomheten** | Valgfri tekst, for eksempel *Felles løsning for kommunens skoler*. Tøm feltet for å fjerne beskrivelsen. Maksimalt 2 000 tegn. |

QM+ fjerner mellomrom først og sist i disse tre feltene. Bruk ren tekst uten kontrolltegn som tabulatorer og linjeskift. Innloggingstjenesten kan sende med beskrivelsen før brukeren har logget inn. Unngå derfor fortrolige opplysninger i feltet.

## Endre bare visningsnavnet {#display}

Skriv det nye navnet i **Virksomhetens visningsnavn** og la hengelåsen være lukket. Sjekk **Innloggingstittel** nedenfor. Har du lagt inn en egen tittel, vises den fortsatt ved innlogging. Tøm tittelfeltet hvis du vil vise det nye visningsnavnet. Velg **Lagre endringer** og [kontroller overskriften](../login/#verify).

## Endre navnet de ansatte skriver {#rename}

**Når navnebyttet er lagret, virker ikke det gamle virksomhetsnavnet lenger.** Lenker med virksomhets-ID beholder samme ID. Hvis du åpner en slik lenke, får du derfor ikke testet det nye navnet.

1. Fortell de ansatte hva det nye navnet er, og når de skal ta det i bruk. Finn veiledninger som fortsatt viser det gamle navnet.
2. Trykk på den lukkede hengelåsen, **Lås opp virksomhetsnavnet for redigering**. Bytt ut *demokommune* med ønsket navn, her *demoby*.
3. Sjekk stavemåten, visningsnavnet og tittelen hver for seg. Teksten du skrev, blir stående hvis du låser feltet igjen. Vil du angre før lagring, skriver du inn det gamle navnet igjen eller laster siden på nytt for å forkaste ulagrede endringer.
4. Velg **Lagre endringer**. Åpne Generell på nytt og sjekk verdien. Får du en advarsel, [sjekk hva som ble lagret](../save/#errors) før du ber de ansatte bytte navn.

![Feltet for virksomhetsnavn er låst opp og viser demoby mens visningsnavnet er uendret](renamed.png "Den åpne hengelåsen lar deg skrive i feltet. Visningsnavnet er fortsatt Demokommune.")

## Kontroller navnebyttet {#verify}

La økten din stå åpen. Åpne et eget privat nettleservindu og start i feltet **Organisasjon**. Skriv det nye navnet og velg **Neste**. Kontroller at du kommer til riktig virksomhet. Oppdater veiledninger som viser det gamle navnet. Vil du bytte tilbake etter lagring, må du gjennomføre et nytt navnebytte. Da må det gamle navnet fortsatt være ledig.
