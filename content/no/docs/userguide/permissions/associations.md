---
title: "Finn ut hvor en tillatelse kommer fra"
linkTitle: "Rolletilknytninger"
description: "Skill direkte tildelinger fra roller som følger en brukertype, og sjekk koblinger til skjemaer, arbeidsflyter og avdelinger."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Tillatelser","Rolletilknytninger","Administrasjon"]
preview_image: "associations.png"
weight: 4
group: 1
---

## Hvordan fikk Sam og Alex samme rolle? {#users}

1. Finn *Månedsrapporter* under **Egendefinerte tillatelser** i [Tillatelser](https://qmplus.app/module/admin/user-management/permissions). Velg informasjonsikonet i **Info**.
2. Velg **Brukere** i **Rolletilknytninger**. Søk etter personen og les **Tilknytningskilde** og avdeling.
3. På raden til Sam står **Via brukertype** og navnet *Rapportleser*. Sjekk denne typen under **Brukertyper**. På raden til Alex står **Direkte tildeling**. Sjekk profilen til Alex.

![Rolletilknytninger der Sam Demo har rollen via Rapportleser og Alex Example har en direkte tildeling](associations.png "Samme rolle har to ulike kilder. Se etter flere kilder på raden til hver person.")

## Sjekk andre tilknytninger {#other}

- **Skjemaer** viser skjematillatelser, roller som kopieres til nye meldinger og gjeldende eller publiserte eskaleringsinnstillinger. Historiske versjoner og uttrykk er utelatt.
- **Arbeidsflyter** viser lagrede koblinger til eskalering, også deaktiverte innstillinger. En slik kobling gir ingen rett til å utføre en overgang.
- **Avdelinger** viser avdelinger som har en direkte kobling til rollen.

## Hvis listen er tom {#empty}

Tøm søket i gjeldende fane, velg **Alle statuser** og sjekk valgt avdeling. Hver fane husker sine egne filtre. Vinduet viser lagrede koblinger du har tilgang til. For å finne ut om en person kan åpne en bestemt sak, må du også sjekke aktiv brukertype, avdeling og [saksfiltre](../../user-types/filters/#cases).
