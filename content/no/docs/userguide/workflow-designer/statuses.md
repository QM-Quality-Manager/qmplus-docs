---
title: "Opprett og vedlikehold statuser"
linkTitle: "Statuser og grupper"
description: "Skill mellom navnet på en status, gruppen den tilhører og rollen den har ved start eller lukking."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Statuser", "Statusgrupper", "Lukking av saker"]
preview_image: statuses.png
weight: 5
group: 1
---

## Legg til en egen status for avviste meldinger

I [den enkle arbeidsflyten](../first-workflow/) ender alle saker i *Lukket*. Legg til *Avvist* slik at du kan skille duplikater fra saker der arbeidet er gjennomført.

1. Åpne **Struktur → Statuser → Ny status**.
2. Skriv *Avvist* i **Statusnavn** og velg **Lukket** som **Statusgruppe**.
3. Velg en farge. Skriv for eksempel *Meldingen gjelder en sak som allerede er registrert* i **Beskrivelse**.
4. Velg **Lagre endringer** i sidepanelet. Kontroller at *Lukket* fortsatt er valgt som sluttstatus under **Generelt**.
5. [Opprett overgangen Avvis](../dialogs/) for å gjøre den nye statusen tilgjengelig fra *Ny*.

![Statuslisten viser Ny, Til behandling, Lukket, Avvist og Tiltak](statuses.png "Lukket og Avvist har samme type. Tiltak brukes først når du kobler til en egen tiltaksarbeidsflyt.")

## Velg gruppe etter hva statusen betyr

| Statusgruppe | Når passer den? |
| --- | --- |
| Åpen | Nyregistrert sak som skal behandles |
| Ubearbeidet | Mottatt sak som venter på vurdering |
| Under arbeid | Pågående behandling, for eksempel Befaring avtalt |
| I tiltaksprosess | Meldingen skal følges opp med et eget tiltak |
| Lukket | Avsluttet sak, uansett om utfallet er Lukket eller Avvist |
| Slettet | Status som representerer sletting av en sak |

Gruppen **I tiltaksprosess** er tilgjengelig for meldinger med overgangskontroll. [Koble til et tiltak](../linked-workflows/) før du bruker den som mål i en overgang.

## Sjekk automatiske valg

Den første statusen i gruppen **Åpen** blir startstatus hvis ingen er valgt. Tilsvarende blir den første i **Lukket** sluttstatus. Du kan endre valgene under **Generelt**. Der viser startlisten aktive statuser, mens sluttlisten viser statuser i gruppen **Lukket**.

## Endre eller deaktivere en status

Velg blyanten på raden for å endre navn, gruppe, beskrivelse eller farge. Bruk språkvalget hvis du trenger navn på flere språk. Fyll ut navn i alle språk du har valgt.

Bruk av/på-ikonet for å deaktivere. Finn statusen igjen med **Inaktiv** eller **Alle**. Se etter tilknyttede overganger i **Diagram → Vis inaktive**. Kontroller også start- og sluttstatus. Å deaktivere en status er ikke en måte å flytte saker til en ny status på.
