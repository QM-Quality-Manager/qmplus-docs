---
title: "Ta arbeidsflyten i bruk på et skjema"
linkTitle: "Ta i bruk og test"
description: "Koble meldingsarbeidsflyten til riktig skjematype og prøv den fra saksbehandlerens side."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Skjematyper", "Meldinger", "Testing"]
preview_image: form.png
weight: 13
group: 3
---

## Finn koblingen mellom skjema og arbeidsflyt

Et skjema har en **skjematype**. På skjematypen velger du hvilken **arbeidsflyt** nye meldinger skal følge. En arbeidsflyt som er lagret i designeren, er dermed ikke automatisk valgt for et skjema.

Skjemaet *Meld feil på skolebygg* bruker skjematypen *Byggavvik*. På *Byggavvik* velger du arbeidsflyten *Avviksbehandling*.

> Flere skjemaer kan bruke samme skjematype. Kontroller hvilke skjemaer som deler den før du endrer koblingen. Bruk gjerne en egen skjematype og et testskjema når du øver.

## Velg arbeidsflyten

1. Åpne **Administrator → Arbeidsflyter og regler → Arbeidsflyter**. Finn *Avviksbehandling* under **Aktiv**. Kontroller at typen er **Melding**.
2. Gå til **Administrator → Skjema og data → Skjematyper**. Åpne skjematypen som testskjemaet bruker.
3. Velg *Avviksbehandling* i **Arbeidsflyt** og velg **Lagre**.
4. Kontroller kolonnen **Arbeidsflyt** i listen over skjematyper. Åpne skjemaet under **Skjemaer** og kontroller at det bruker riktig skjematype.

![Feltet Arbeidsflyt i redigering av skjematype](form.png "Listen inneholder bare meldingsarbeidsflyter. En arbeidsflyt av typen Tiltak velges i en overgang på meldingen.")

## Prøv en ny melding

Bruk et testskjema og testmottakere. En registrering kan sende reelle varsler og opprette oppgaver eller tiltak. Gi meldingen en tydelig tittel, for eksempel *Test – løs håndløper*.

| Gjør dette | Kontroller dette |
| --- | --- |
| Registrer meldingen | Startstatus er Ny når tidlig behandling er av |
| Åpne saken som saksbehandler | Start behandling er tilgjengelig |
| Velg Start behandling | Saken går til Til behandling uten dialog |
| Velg Lukk saken | Saken ender i Lukket og endringen vises i statushistorikken |

## Kontroller utvidelsene

Bruk en ny melding for hvert alternativ. [Prøv avvisning, tiltak og gjenåpning](../examples/). Kontroller den faktiske mottakeren av et varsel, ikke bare at hendelsen er slått på.

Hvis saken følger en annen vei enn ventet, skriv ned skjema, skjematype, nåværende status og handlingen du valgte. [Finn årsaken i feilsøkingen](../troubleshooting/).
