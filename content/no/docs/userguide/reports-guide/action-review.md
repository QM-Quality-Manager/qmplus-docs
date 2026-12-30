---
title: "Ta med riktige tiltak til oppfølgingsmøtet"
linkTitle: "Forbered et møte om tiltak"
description: "Velg tiltakene som hører til møtet, finn oppgavene som gjenstår og avtal hvem som følger opp hver av dem."
weight: 4
group: 0
tags: ["Rapporter og status", "Tiltak", "Tiltaksrevisjoner", "Tidslinje", "Oppfølging"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
preview_image: "select-repairs.png"
audience: "user"
tutorial: true
---

På neste HMS-møte ved skolen skal dere følge opp rekkverket i trappen og rømningsveien. Ett tiltak ble registrert i forrige måned. Velger du bare inneværende måned, kan tiltaket falle utenfor selv om fristen er nå.

## Bestem hva dere skal gjennomgå {#steps}

Åpne [Revisjoner → Tiltak](https://qmplus.app/module/revision/action). Søk etter en tidligere gjennomgang av de samme reparasjonene. Åpne den hvis den dekker møtet. Vil du starte en ny, velger du **Opprett tiltaksrevisjon**.

![Tiltaksrevisjoner med søk, filtre og Opprett tiltaksrevisjon](screen-action-review.png "Finn en eksisterende gjennomgang i denne listen. Selve reparasjonene finner du under Arkiv → Tiltak.")

Skriv *Reparasjoner ved Nord skole* og beskriv hva dere skal avgjøre. Sjekk **Avdeling** og **Synlighet**. La **Skjema** stå tomt hvis tiltakene kommer fra ulike skjemaer. Velger du ett skjema, avgrenser du utvalget.

| Hva skal møtet gi svar på? | Tiltaksvalgmodus |
| --- | --- |
| Hvordan går det med akkurat disse to reparasjonene, uansett når de ble registrert? | **Velg individuelle tiltak** |
| Hvilke tiltak ble registrert i desember? | **Velg etter datoperiode** med 1.–31. desember som periode |

Perioden gjelder **datoen tiltaket ble registrert**. En reparasjon registrert i november med frist i desember blir med i den første gjennomgangen hvis du velger tiltaket selv.

## Velg de to tiltakene {#select}

1. Finn tiltaksnumrene under [Arkiv → Tiltak](https://qmplus.app/module/case/action). Bruk numrene til reparasjonene selv om den opprinnelige [meldingen](../../case-handling/archive/) har et annet nummer.
2. Under **Tiltaksvalgmodus** velger du **Velg individuelle tiltak → Velg tiltak**. Bruk søkefeltet eller trakten hvis listen er lang.
3. I eksemplet krysser du av for **201** for rekkverket og **204** for rømningsveien. Sjekk titlene øverst og antallet på **Legg til 2 oppgaver** før du bekrefter.

![Valgpanelet med tiltak 201 for rekkverket og 204 for rømningsveien krysset av](select-repairs.png "Sjekk begge numrene. Et tiltak med lignende beskrivelse kan gjelde en annen bygning.")

## Kontroller utkastet og lagre {#save}

1. Sjekk listen **Valgte tiltak** i utkastet. Hvis du endrer utvalget, kontroller at alle tiltakene er med når du kommer tilbake fra panelet. Et nytt utvalg kan erstatte det forrige.
2. Velg **Opprett tiltaksrevisjon** øverst for å lagre. Hvis et språkflagg blir markert, fyll inn navnet på det språket. Vil du heller bruke en periode, fjern først tiltakene du har valgt enkeltvis. Disse numrene har forrang når både tiltak og datoer er valgt.

![Begge reparasjonene står under Valgte tiltak før tiltaksrevisjonen opprettes](selected-repairs.png "Valgene fyller ut utkastet. Du lagrer gjennomgangen med Opprett tiltaksrevisjon.")

## Gjennomfør møtet {#check}

Åpne **Tidslinje** i den lagrede revisjonen. Mangler fanen, sjekk at revisjonen er opprettet og åpne den fra listen igjen. Velg **Fjern alle** hvis tidligere filtre på tidslinjen skjuler oppgaver. Finn åpne tiltak med **Tiltaksstatus**, og avgrens deretter med **Oppgavestatus** eller **Deltaker**. Sammenlign planlagte datoer med møtedatoen.

Avtal hvilken dokumentasjon som mangler, hvem som følger opp og når det skal skje. Et eksempel er «Drift legger ved bilde av begge rekkverksfestene innen fredag. Vaktmesteren kontrollerer rømningsveien på torsdag.»

**Mangler et tiltak?** Sjekk numrene, skjemaet, avdelingen og eventuell registreringsperiode. En tom tidslinje kan også skyldes at ingen oppgaver passer med filtrene. Åpne [selve tiltaket](../../case-handling/actions/) og kontroller status. Tiltaket blir ikke fullført av at du oppretter en revisjon.

Mangler **Revisjoner → Tiltak**, be en administrator sjekke [Revisjoner](../../../references/permissions/#role-237) og [tilgangen til tiltaksrevisjoner](../../../references/permissions/#role-240).
