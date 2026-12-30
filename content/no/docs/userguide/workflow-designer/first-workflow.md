---
title: "Lag din første arbeidsflyt"
linkTitle: "Din første arbeidsflyt"
description: "Bygg Avviksbehandling med tre statuser og to overganger. Kontroller at en ny melding kan gå hele veien til Lukket."
date: 2026-12-28
lastmod: "2026-12-30"
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Kom i gang", "Meldinger", "Statuser", "Overganger"]
preview_image: transition.png
weight: 3
group: 0
search_terms: ["Opprett en arbeidsflyt", "Lag en arbeidsflyt", "Hvordan oppretter jeg en arbeidsflyt"]
tutorial: true
audience: "admin"
---

Begynn med en ny arbeidsflyt for å øve. Bruk navnet i eksemplet eller legg til initialene dine hvis navnet er i bruk. Du skal kontrollere veien gjennom diagrammet. Du kan fullføre uten å koble til et skjema eller registrere en sak.

## 1. Gi arbeidsflyten navn og type

Velg **Administrator → Arbeidsflyter og regler → Arbeidsflyter → Ny**. Skriv *Avviksbehandling* i **Arbeidsflyttittel**. Velg **Melding** i **Enhetstype**.

![Avviksbehandling med enhetstype Melding](type.png "Velg Melding for å kunne bruke arbeidsflyten på en skjematype.")

> Du kan ikke bytte enhetstype etter at arbeidsflyten er opprettet. La start- og sluttstatus stå tomme mens du oppretter statusene i neste trinn.

## 2. Opprett tre statuser

Velg **Struktur → Statuser → Ny status**. Fyll ut **Statusnavn** og **Statusgruppe** fra første rad. Velg en farge og eventuelt en beskrivelse. Velg **Lagre endringer** i sidepanelet. Gjenta for de to neste radene.

| Statusnavn | Statusgruppe | Betydning |
| --- | --- | --- |
| Ny | Åpen | Meldingen er mottatt |
| Til behandling | Under arbeid | Noen undersøker saken |
| Lukket | Lukket | Arbeidet er ferdig |

![Sidepanelet Ny status med statusnavnet Ny og gruppen Åpen](status.png "Navnet er det saksbehandleren ser. Gruppen angir hva slags status dette er.")

## 3. Koble statusene sammen

Gå til **Struktur → Overganger → Ny overgang**. Opprett begge radene nedenfor. La **Dialog** stå tom. Velg **Lagre endringer** i sidepanelet for hver rad.

| Overgangsnavn | Fra status | Til status |
| --- | --- | --- |
| Start behandling | Ny | Til behandling |
| Lukk saken | Til behandling | Lukket |

![Overgangen Start behandling fra Ny til Til behandling](transition.png "Fra status bestemmer hvor handlingen kan brukes. Til status bestemmer resultatet.")

## 4. Kontroller og lagre

1. Åpne **Generelt**. Kontroller at **Starte saksstatus** er *Ny*, og at **Lukk saksstatus** er *Lukket*.
2. La **Tidlig saksbehandling** og **Skru av transisjon sjekking** være avslått i dette eksemplet.
3. Åpne **Diagram**. Følg pilen fra *Ny* til *Til behandling* og deretter til *Lukket*. Mangler en pil, sjekk **Fra status** og **Til status** i **Struktur**.
4. Velg **Lagre endringer** øverst. Åpne arbeidsflyten på nytt og kontroller at **Struktur** viser tre statuser og to overganger.

**Resultat.** En ny melding har én vei videre. Den må innom *Til behandling* før den kan lukkes med *Lukk saken*.

**Prøv igjen.** Start ved *Lukket* og følg pilene bakover. Hvilken overgang er den eneste veien inn? Du skal finne *Lukk saken* fra *Til behandling*. Se [ordlisten](../glossary/) eller les [hvordan reglene påvirker hvem som behandler meldingen](../../../explanation/workflow-and-rules/).

[Ta arbeidsflyten i bruk på en skjematype](../use/) eller [legg til avvisning med begrunnelse](../dialogs/). Senere skjermbilder viser den utvidede arbeidsflyten.
