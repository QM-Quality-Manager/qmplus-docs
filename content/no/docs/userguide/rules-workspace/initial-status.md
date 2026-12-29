---
title: "Velg startstatus ut fra kategori"
linkTitle: "Startstatus"
description: "Bruk skjema, saksstatus og én eller flere kategorier til å bestemme hvor en ny melding skal starte."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Regler", "Arbeidsflytregler", "Statuser", "Kategorier"]
preview_image: status.png
weight: 6
group: 2
---

Tenk deg at meldinger om ergonomi skal gå rett til behandling. En statusregel velger startpunktet for en ny melding i arbeidsflyten til skjemaet. Meldinger som allerede finnes, beholder statusen sin.

## Finn statusen som hører til skjemaet

1. Velg **Regler for arbeidsflyt → Opprett arbeidsflytregel**. Skriv *Ergonomi til behandling*.
2. Velg **Melding → Overstyr saks status avhengig av kategori valgt**. Nå får du egne felt for skjema og status.
3. Velg **Skjema**. I eksemplet heter det *HMS Rapport*.
4. Under **Saksstatus** velger du en status fra arbeidsflyten som er knyttet til skjemaet. Her velger vi *Under behandling*. Navnene kan være annerledes hos dere.

## Velg enkeltkategorier

Velg **Configure** ved **Kategorier**. Finn gruppen, for eksempel *HMS-områder*. Utvid raden som viser antall kategorier, og merk *Ergonomi*. Merker du selve gruppen, kan alle kategoriene bli valgt. Sjekk antallet før du velger **Lagre Endringer** i sidepanelet.

![HMS-områder er åpnet med én valgt kategori og et kryss ved Ergonomi](groups.png "Én valgt kategori avgrenser regelen til Ergonomi. Sjekk de andre avkrysningsboksene hvis tallet er høyere enn ventet.")

Tilbake i regelen sjekker du **Valgte kategorigrupper** og **Valgte kategorier** hver for seg. Bytter du skjema, velger du status og kategorier på nytt.

![HMS Rapport med saksstatus Under behandling og valgt kategori Ergonomi](status.png "Les regelen ovenfra og ned. En ny HMS Rapport i kategorien Ergonomi skal starte med status Under behandling.")

## Kontroller at regelen er lagret

Velg **Lagre** når regelen skal tre i kraft. Se etter en bekreftelse og åpne regelen igjen for å sjekke skjema, status og kategorier. **Hvis du ikke får bekreftelse**, se [sjekklisten for statusregler](../troubleshooting/#status).

Velg **Overstyr saksstatus når kategorien er valgt** under **Test regler**. Velg **Melding**, skjemaet og samme kategori. Se hvilken arbeidsflyt og status resultatet viser. Prøv deretter en annen kategori. Da skal denne regelen falle bort. En statusregel kan gi treff selv om antallet matchende brukere er null.
