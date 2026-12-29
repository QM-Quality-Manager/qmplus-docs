---
title: "Rediger, deaktiver eller slett en kalender"
linkTitle: "Endringer og status"
description: "Endre felles innstillinger, hent tilbake en inaktiv kalender eller fjern en kalender og aktivitetene i den."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Kalendere","Aktivitetsplan","Administrasjon"]
preview_image: "edit.png"
weight: 5
group: 1
---

## Rediger en felles kalender {#edit}

Finn riktig rad i [Administrator → Kalendere](https://qmplus.app/module/admin/calendar) og velg blyanten. Endre navn, beskrivelse, farge, avdeling eller [synlighet](../visibility/). Velg **Lagre Endringer** og åpne raden på nytt for å kontrollere resultatet.

![En lagret kalender med avdeling, synlighet og knappen Slett kalenderen](edit.png "En lagret kalender har valget Slett kalenderen under Synlighet. Bruk blyanten for å endre selve kalenderen.")

Hvis blyanten og av/på-knappen mangler, sjekk hvilken avdeling kalenderen tilhører. Listen viser knappene for kalendere i den delen av avdelingsstrukturen du administrerer. Hvis detaljene ikke lastes inn, sjekk både [Aktivitetsplan (ID 15)](../../../references/permissions/#role-15) og [Aktivitetsadministrator (ID 66)](../../../references/permissions/#role-66).

## Deaktiver eller aktiver på nytt {#status}

Deaktiver kalenderen hvis du vil ta den ut av den aktive listen og beholde aktivitetene. Bruk [bryteren i Aktivitetsplan](../plan/#show) hvis endringen bare skal gjelde deg.

1. Finn kalenderen under **Aktiv** og sjekk avdelingen. Hold pekeren over av/på-knappen og se etter **Deaktiver**.
2. Trykk én gang. Status endres med det samme. Sjekk at kalenderen vises under **Inaktiv**.
3. For å ta kalenderen i bruk igjen velger du **Aktiver** på raden under **Inaktiv**. Se etter kalenderen under **Aktiv**.

![Fanen Inaktiv med valget Aktiver for Høstgjennomgang](inactive.png "Velg Aktiver for å ta en eksisterende kalender i bruk igjen uten å opprette en kopi.")

Deaktivering endrer status på selve kalenderen. Hvis en planlagt vernerunde er avlyst, sjekk også aktiviteten og varslene som er satt opp for den.

## Slett en kalender og aktivitetene i den {#delete}

> **Når du sletter kalenderen, sletter du også aktivitetene som hører til.** Gå gjennom planlagte aktiviteter i Aktivitetsplan først. Deaktiver kalenderen hvis du vil beholde aktivitetene.

1. I **Administrator → Kalendere** velger du blyanten og deretter **Slett kalenderen**.
2. Les navnet i bekreftelsesvinduet. Velg **Avbryt** for å beholde kalenderen uendret.
3. For å gå videre skriver du navnet nøyaktig slik det står, med samme store og små bokstaver og mellomrom. Velg **Slett** og kontroller listen under **Alle**.

![Vinduet Slett kalender viser Vernerunder og en utilgjengelig Slett-knapp](remove.png "I dette eksemplet må du skrive Vernerunder. Navnet må stemme med det som står i vinduet.")
