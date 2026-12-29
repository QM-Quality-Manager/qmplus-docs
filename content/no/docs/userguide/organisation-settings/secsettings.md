---
title: "Angi påloggingsregler og levetid for tokener"
linkTitle: "Angi påloggingsregler og levetid for tokener"
description: "Skill mellom lokale passord, felles pålogging og levetiden til nye API-tokener."
weight: 4
group: 0
tags: ["Virksomhetens innstillinger", "Sikkerhetsinnstillinger", "Velg hvilken regel du vil endre"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne Sikkerhetsinnstillinger i QM+](https://qmplus.app/module/admin/preferences/security).

## Velg hvilken regel du vil endre {#steps}

![Sikkerhetsinnstillinger med levetid for token og valg for passord](prefs.png "Velg Sikkerhetsinnstillinger i Preferanser for å angi reglene. Påloggingshistorikken har en egen side.")

1. Åpne **Administrator → Preferanser → Sikkerhetsinnstillinger**. Sjekk passordlengde og krav til antall sifre, store og små bokstaver og symboler. Totrinnsvalget gjelder lokal pålogging.
2. Hvis bare knappen for felles pålogging skal vises, test leverandøren først. Brukernavn og passord skjules i utgangspunktet. Bruk alternativet for annen pålogging der det finnes.
3. Under **Levetid for API-tokener** velger du ubegrenset eller et positivt helt antall måneder. Standardgrensen er 24 måneder. Eksisterende tokener beholder utløpsdatoen.

## Kontroller resultatet {#check}

Lagre og kontroller ny pålogging i en egen økt. Sjekk feil i [Sikkerhet](../../security/). Hvis et eksisterende token utløper for sent, se [erstatning og sletting](../../tokens-workspace/replace/).
