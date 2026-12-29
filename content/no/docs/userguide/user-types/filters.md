---
title: "Styr tildeling og filtrer sakstilgang"
linkTitle: "Finkornede tillatelser"
description: "Bestem hvilke typer en administrator kan tildele og avgrens sakslisten etter skjema, kategori, arbeidsflyt eller status."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Brukertyper","Skjemaer","Administrasjon"]
preview_image: "filters.png"
weight: 3
group: 1
---

Åpne **Finkornede tillatelser** på brukertypen. Den første delen styrer hva en person med denne brukertypen kan tildele andre. De øvrige filtrene gjelder hva personen selv kan se og gjøre.

![Finkornede tillatelser med tildelingstilgang og filter for tilgjengelige skjemaer](filters.png "Et tomt utvalg har ulik betydning for tildeling av brukertyper og filtrering av skjemaer.")

## Hvilke typer kan administratoren tildele? {#assignable}

Bare systemadministratorer kan endre **Brukertyper som kan tildeles**. **Ubegrenset** lar administratorer med tilgang til brukeradministrasjon velge fritt. **Kun valgte typer** avgrenser valget til listen du angir. En tom liste i denne modusen hindrer alle tildelinger. Eksisterende tilknytninger utenfor listen vises som skrivebeskyttet.

## Avgrens sakslisten til en rapportleser {#cases}

1. Velg rapportskjemaet under **Tilgjengelige skjemaer**. Et tomt felt gir ingen ekstra filtrering. Valg av et skjema gir i seg selv ingen tilgang til skjemaet.
2. Velg **Legg til skjemainnstilling** under **Kategorigrupper per skjema**. Velg skjema og aktuelle grupper eller kategorier. Det holder med treff på ett av valgene. Overordnede grupper og undergrupper må velges separat.
3. Avgrens videre med **Tillatte arbeidsflyter** og **Tillatte saksstatusgrupper**. La et felt stå tomt for å hoppe over det filteret.
4. Velg **Lagre**. Kontroller en sak leseren skal se og en sak utenfor valgt skjema eller status. Bruk samme avdeling og aktive brukertype i begge tilfeller.

## Redigering og registrering {#editing}

**Kun lesing** begrenser endringer i eksisterende saksdata. Eierskap og egne redigeringstillatelser kan påvirke hva som fortsatt kan endres. **Full registreringsadgang** tillater registrering utenfor skjemafilteret til brukertypen. Andre skjema- og avdelingstillatelser gjelder fortsatt.
