---
title: "Legg til oppgaver når en melding registreres"
linkTitle: "Legg til oppgaver når en melding registreres"
description: "Lag en sjekkliste for saksbehandleren og legg til en reparasjonsoppgave bare når læreren velger Trapp."
weight: 5
group: 1
tags: ["Lag et avviksskjema", "Oppgavemaler", "Bygg malen"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne Oppgavemaler i QM+](https://qmplus.app/module/admin/forms-hub/task-templates).

## Bygg malen {#steps}

![Redigering av oppgavemal med avdeling, saksfelt og oppgaver](screen-new-task.png "Bruk avdelingsvelgeren for å angi omfang. Legg inn selve arbeidet under Oppgaver.")

1. Velg **Ny** under **Oppgavemaler**. Gi malen navnet *Kontroller bygning*, velg avdeling og ta med aktuelle skoler. Velg meldinger som entitetstype og angi arbeidsflyt hvis malen bare skal gjelde disse sakene.
2. Legg til saksfeltet *Befaringsdato* hvis saksbehandleren skal oppgi datoen. Velg **Legg til oppgave** og kall den *Kontroller stedet*. La den gjelde alle kategorier.
3. Legg til *Kontroller rekkverksfestene*. Velg *Trapp* i kategorioppsettet for denne oppgaven. Lagre oppgaven, plasser den etter kontrollen og lagre malen.
4. Åpne **Oversikt** i skjemaet, velg oppgavemalen og lagre. Bruk to nye testmeldinger med ulike steder. Bare *Trapp* skal gi begge oppgavene. Registrering kan sende varsler, så bruk testmottakere.

## Kontroller resultatet {#check}

Hvis malen mangler, sammenlign avdeling, synlighet, entitetstype og arbeidsflyt. Et ekstra saksfelt lagrer et svar og vises ikke som en oppgave som skal krysses av.
