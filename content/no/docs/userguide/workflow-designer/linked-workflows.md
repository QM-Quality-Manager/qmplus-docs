---
title: "Koble en melding til et tiltak"
linkTitle: "Tilknyttede arbeidsflyter"
description: "Opprett et eget tiltak for reparasjonen og bestem om meldingen skal lukkes automatisk eller etter en kontroll."
date: 2026-12-28
lastmod: "2026-12-30"
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Tiltak", "Meldinger", "Tilknyttede arbeidsflyter"]
preview_image: linked.png
weight: 12
group: 2
search_terms: ["Tilknyttet arbeidsflyt", "Koble arbeidsflyter sammen"]
---

## Finn en tiltaksarbeidsflyt

Et tiltak kan ha egen ansvarlig, frist og status. I eksemplet følger skolen opp meldingen, mens eiendomsavdelingen får ansvar for reparasjonen. Finn en aktiv arbeidsflyt av typen **Tiltak** og sjekk hvilken status et nytt tiltak skal starte i. I eksemplet heter de *Tiltak* og *Nytt tiltak*.

## Opprett overgangen som starter tiltaket

1. Åpne meldingsarbeidsflyten *Avviksbehandling*. Velg **Struktur → Statuser → Ny status**. Kall statusen *Tiltak* og velg **I tiltaksprosess**. Lagre i panelet.
2. Velg **Overganger → Ny overgang**. Kall den *Planlegg tiltak*. Velg *Til behandling* som fra-status og *Tiltak* som til-status.
3. Velg hva som skal skje med **Tilknyttet melding** når tiltaket lukkes.
4. Velg **Arbeidsflyt** og **Start-status** under **Relatert arbeidsflyt**. Lagre overgangen.

![Valget Behold kun som referanse under Tilknyttet melding](linked.png "Her må skolen selv ta stilling til om meldingen er ferdigbehandlet.")

| Valg | Når tiltaket lukkes |
| --- | --- |
| Lukk den tilknyttede meldingen | Meldingen lukkes også. Dette er standardvalget. |
| Behold kun som referanse | Koblingen beholdes. Meldingen er fortsatt åpen. |

![Relatert arbeidsflyt satt til Tiltak med startstatus Nytt tiltak](related.png "Start-status her gjelder det nye tiltaket. Meldingen har sin egen status.")

## Legg til en egen kontroll før lukking

I eksemplet velger vi **Behold kun som referanse**. Opprett derfor *Tiltak gjennomført* fra *Tiltak* til *Lukket* i meldingsarbeidsflyten. Hvis åpne tiltak skal hindre lukking, velg **Generelt → Krev at tilknyttede tiltak er lukket**. Lagre arbeidsflyten.

**Kontroll.** Bruk *Planlegg tiltak* på en testmelding. Kontroller at det nye tiltaket starter i *Nytt tiltak*. Når reparasjonen er ferdig og tiltaket er lukket, skal skolen fortsatt kunne kontrollere arbeidet og velge *Tiltak gjennomført*.

## Koble høring eller revisjon til et dokument {#documents}

Åpne dokumentarbeidsflyten og gå til **Generelt → Tilknyttede arbeidsflyter**. Aktiver den aktuelle koblingen, velg en arbeidsflyt av typen **Høring** eller **Revisjon** og lagre. Kontroller også **Vis Ny høring** eller **Vis Ny revisjon** under **Dokumenthandlinger**.

![Tilknyttede arbeidsflyter med egne valg for høring og revisjon](associated.png "Høring og revisjon kan ha hver sin arbeidsflyt. Kontroller at riktig type er valgt.")
