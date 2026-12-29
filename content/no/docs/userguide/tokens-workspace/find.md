---
title: "Finn tokenet som en integrasjon eller mobil bruker"
linkTitle: "Finn et token"
description: "Velg riktig liste og kjenn igjen oppføringen på brukeren, avdelingen og utløpsdatoen."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Tokener", "API-tokener", "Mobiltilgang"]
preview_image: "tokens.png"
weight: 1
group: 0
---

En skole henter en ukesrapport med kontoen til Sam Demo. Sam bruker også QM+ på mobilen. For å endre tilgangen til rapporten uten å avbryte mobiløkten må du først finne riktig liste.

## Velg liste

Gå til **Administrator → Sikkerhet → Oversikt** og velg **Administrer tokener**. Du kan også åpne fanen **Tokener**. Siden har overskriften **Nøkler**.

![Oversikten med knappene Administrer tokener og Vis sikkerhet](overview.png "Administrer tokener åpner listene over tilganger. Vis sikkerhet åpner påloggingshistorikken.")

| Hva vil du gjøre? | Velg | Når du åpner raden, ser du |
| --- | --- | --- |
| Sjekke ukesrapporten, SCIM eller en MCP-klient | **API nøkler** | Tilgang, utløpsdato og påloggingsinformasjon for integrasjonen |
| Sjekke eller avslutte en mobiløkt | **Påloggede mobil brukere** | Et sidepanel med opplysninger om brukeren og økten |

## Finn ukesrapporten

1. Åpne **API nøkler**. Skriv *Demo* i **Søk**. Du kan også søke på e-postadresse, avdeling eller brukertype. Navnet på tokenet alene gir ikke alltid treff.
2. Finn *Ukesrapport* under **Titel**. Kontroller **Bruker**, **Avdeling** og **Brukertype**. Samme konto kan ha flere tokener.
3. Sjekk **Utløpsdato**. **Oppdatert på** viser et annet tidspunkt. Velg **Kolonner** eller rull sidelengs hvis du mangler en kolonne.

![Ukesrapport er knyttet til Sam Demo i Demokommune med brukertypen Rapportleser](tokens.png "Rapporten bruker Sams tilgang som Rapportleser. Datoen til høyre viser når tokenet utløper.")

Velg selve raden for å se detaljene. Neste skjermbilde kan vise hemmelige verdier. Avkryssingsboksen merker raden for [sletting](../replace/#selection) og endrer verktøylinjen.
