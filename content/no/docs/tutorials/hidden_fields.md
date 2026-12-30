---
title: "Skjulte felt i den tidligere skjemabyggeren"
earlier: true
description: "Skjul et felt i et skjema og sammenlign samme melding med og uten tillatelse til å se feltet."
weight: 100
draft: false
toc: true
date: 2026-06-20
lastmod: 2026-12-30
tags: ["Skjema", "Skjulte felt"]
---

> Se [felt i skjemabyggeren](../../userguide/incident-forms/fields/) for dagens innstillinger. Bildene nedenfor viser et eldre skjema.

Eksemplet bruker denne innebygde tillatelsen.

| Tillatelse | Beskrivelse |
|------------|-------------|
| [`ACCESS_HIDDEN_FIELDS`](../../references/permissions/#role-61) | Tilgang til skjulte felt i skjemainnsendinger. |

Hvis feltet krever en [egendefinert tillatelse](../../userguide/permissions/custom/), må den samme tillatelsen tildeles brukeren eller brukertypen. Sammenlign visningen for to kontoer.

## Opprett et skjult felt

Vi starter med å opprette et enkelt skjema med to tekstfelt.

{{< zoomableImage src="images/hidden_fields/hidden_fields_1.png" caption="Enkelt skjema med felt" >}}

Vi starter med et enkelt skjema med to tekstfelt. Vi skal endre innstillingene for tekstfeltet til venstre slik at det blir skjult.

{{< zoomableImage src="images/hidden_fields/hidden_fields_2.png" caption="Velg alternativet for skjult felt" >}}

Velg alternativet `Visible only for people with see hidden field`, og klikk deretter på lagre endringer for å bruke innstillingen på skjemaet.

> Innholdet i skjemafeltet vil bare være synlig for personen som registrerte skjemaet, eller for brukere som har tillatelsen `ACCESS_HIDDEN_FIELDS` gjennom en brukertype eller en rolle som er lagt direkte på brukeren.

## Registrer en skjemainnsending

La oss registrere en skjemainnsending som en ansatt for å se hvordan det skjulte feltet vises. Vi har lagt inn sensitiv informasjon i det skjulte feltet.

{{< zoomableImage src="images/hidden_fields/hidden_fields_3.png" caption="Registrering av en skjemainnsending med et skjult felt" >}}

## Se skjemainnsendingen uten tillatelse

La oss se hvordan meldingen ser ut for en saksbehandler som åpner skjemaet uten tillatelsen `ACCESS_HIDDEN_FIELDS`.

{{< zoomableImage src="images/hidden_fields/hidden_fields_8.png" caption="Skjemainnsending med skjult felt for en bruker uten tillatelsen" >}}

> Som vi ser, får ikke saksbehandleren se informasjonen som er lagret i `secret field`, fordi brukeren ikke har tillatelse til å se den.

## Legg tillatelsen til brukeren

La oss legge tillatelsen `ACCESS_HIDDEN_FIELDS` til brukeren og se hvordan skjemainnsendingen ser ut for brukeren etterpå.

> I dette tilfellet legger vi tillatelsen direkte på brukeren. Den kan også legges på en brukertype hvis vi ønsker å gi tillatelsen til en gruppe brukere.

{{< zoomableImage src="images/hidden_fields/hidden_fields_5.png" caption="Side for brukertillatelser" >}}

Klikk deretter på `Configure permissions` og legg tillatelsen `ACCESS_HIDDEN_FIELDS` til brukeren.

{{< zoomableImage src="images/hidden_fields/hidden_fields_6.png" caption="Legg tillatelsen til brukeren" >}}

Klikk på `Select Permission` for å legge tillatelsen til brukeren, og klikk deretter på `Save` for å lagre endringene.

{{< zoomableImage src="images/hidden_fields/hidden_fields_7.png" caption="Brukeren med den nye tillatelsen lagt til" >}}

> Denne brukeren har nå tillatelse til å se det skjulte feltet i skjemaet.

## Se skjemainnsendingen med tillatelsen

Når vi går tilbake til meldingen, kan vi nå se den hemmelige meldingen i feltet fordi vi har tillatelse til å se den.

{{< zoomableImage src="images/hidden_fields/hidden_fields_4.png" caption="Skjult felt i skjemaet er synlig" >}}
