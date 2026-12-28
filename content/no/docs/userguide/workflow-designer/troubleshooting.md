---
title: "Finn og rett feil i arbeidsflyten"
linkTitle: "Feilsøking"
description: "Start med det du ser på skjermen. Sjekk innstillingene i rekkefølge før du endrer arbeidsflyten."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Feilsøking", "Overganger", "Varsler"]
preview_image: inspect-route.png
weight: 15
group: 3
---

## Faner eller valg mangler

**Jeg ser bare Generelt.** Velg **Enhetstype**. På en ny arbeidsflyt kommer **Struktur** og **Diagram** fram etter at du har valgt type. **Maler** vises for dokumenter.

**Jeg får ikke valgt sluttstatus.** Åpne **Struktur → Statuser**. Minst én status må ha gruppen **Lukket**. Det hjelper ikke å gi en status navnet *Lukket* hvis gruppen er **Under arbeid**.

**Overganger og dialoger er utilgjengelige.** Sjekk **Generelt → Skru av transisjon sjekking**. Med bryteren på er det fri flyt mellom statusene. For en styrt prosess må bryteren være av. Opprett minst én status før du oppretter en overgang i diagrammet.

**Jeg finner ikke arbeidsflyten på skjematypen.** Kontroller at den er lagret, aktiv og av typen **Melding**. Er typen feil, opprett en arbeidsflyt med riktig type. [Sjekk koblingen](../use/).

## Saken tar feil vei

**Saken hopper over Ny.** Kontroller startstatus og **Tidlig saksbehandling → Automatisk overgang (valgfritt)**. Har saken riktig startstatus, men feil saksbehandler, sjekk reglene for tidlig behandling og tildeling.

**En handling mangler.** Finn sakens nåværende status. Se under **Struktur → Overganger → Alle** etter en aktiv rad med akkurat den fra-statusen. Sjekk også målstatusen og **Diagram → Vis inaktive**. Hvis bare én person mangler handlingen, sammenlign vedkommendes rolle i saken med den som kan utføre den.

**Det dukker ikke opp noen dialog.** Sjekk kolonnen **Dialog** på riktig rad. Samme overgangsnavn kan finnes på flere rader. [Koble dialogen til overgangen](../dialogs/) og lagre overgangen.

**Jeg kan ikke velge Tiltak som mål.** Sjekk at du redigerer en melding med overgangskontroll, og at målstatusen har gruppen **I tiltaksprosess**. Fra **Lukket** eller **Slettet** må saken først tilbake til en arbeidsstatus.

## Lukking og varsling

**Jeg får ikke lukket saken.** Se etter åpne tiltak og uferdige oppgaver. Sammenlign med kravene under **Generelt → Overgangsatferd**. Fullfør arbeidet eller avklar hva som gjenstår. Sjekk også påkrevde felt i dialogen.

**Meldingen ble lukket da tiltaket ble lukket.** Åpne overgangen som opprettet tiltaket. Kontroller **Tilknyttet melding**. Hvis dere vil ha en egen sluttkontroll, se [Behold kun som referanse](../linked-workflows/).

**Ingen e-post kom fram.** Kontroller [hendelse, mottaker og kanal](../notifications/), deretter e-postvalget i **Generelt**. For en påminnelse sjekker du i stedet fristen, frekvensen og klokkeslettet under **Saksinnstillinger**.

## Endringer ser ut til å mangle

**Jeg lagret, men finner ikke arbeidsflyten.** Lagret du i sidepanelet eller øverst? En ny arbeidsflyt må lagres øverst. Se etter **Arbeidsflyt lagret**, og velg **Alle** i listen.

**Jeg valgte Tilbake, men endringen ble stående.** Når du redigerer en eksisterende arbeidsflyt, kan elementet allerede være lagret fra sidepanelet. Åpne riktig rad, rett verdien og lagre den på nytt.

**Navnet mangler på ett språk.** Velg språket i designeren, fyll ut navnet på arbeidsflyten eller elementet, og lagre på riktig sted. [Slik fungerer språk og lagring](../workspace/).
