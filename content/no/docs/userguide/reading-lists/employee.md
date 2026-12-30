---
title: "Bygg dashbordet for ansatte og fullfør lesingen"
linkTitle: "Lesing på ansattes dashbord"
description: "Legg leseoppgavene på Min arbeidsdag og følg Alex fra ett gjenstående dokument til to bekreftede prosedyrer."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Leselister", "Ansatt", "Dashbord", "Leseoppgaver"]
search_terms: ["Lesing for ansatte", "Mine leseoppgaver", "Fullfør lesing"]
preview_image: "employee.png"
audience: "user"
weight: 15
group: 4
tutorial: true
---

**Øver du med skjermbildene?** Tenk deg at [vårens liste](../build-list/) er publisert. Finn prosedyren som gjenstår i visningen til den ansatte. Gjett hvilken fane den flyttes til og sammenlign med det siste bildet. Du kan fullføre uten å endre et felles dashbord eller bekrefte noe.

**Følger du stegene i QMPlus?** Start med en publisert liste som er tildelt Alex og Sam, med to påkrevde prosedyrer og en valgfri håndbok. Begge har bekreftet evakueringsrutinen. En administrator endrer fellesoppsettet i trinn 1. Finnes det allerede, kan du [starte på trinn 2](#open). Alex bruker sin egen ansattkonto i trinn 2 og 3. Fremdriften til Sam er uavhengig av dette.

## 1. Administratoren bygger fellesoppsettet {#layout}

1. Åpne **Administrator → Brukere og avdelinger → [Brukertyper](https://qmplus.app/module/admin/user-management/usertypes)**. Velg *Ansatt → Dashboards*.
2. Velg *Min arbeidsdag*. Starter du fra bunnen av, velger du **+**, skriver *Min arbeidsdag* og velger **Ny**. Under **Aktiver redigering → Konfigurer** angir du avdeling og synlighet for Nord skole og lagrer. Bruk to kolonner.
3. Følg [Lag et dashbord for de ansattes arbeidsdag](../../user-type-dashboards/employee/) for de andre oppgavene. Plasser *Meld fra* og *Min oppfølging* ved siden av hverandre med *Denne uken* under.
4. Med redigering aktivert velger du **Legg til ny komponent → Leselister → Legg til**. Skriv *Mine leseoppgaver*. Under **Lister som skal vises** velger du **Alle tildelte lister**. Lagre komponenten.

![Komponenten Leselister satt opp til å vise alle lister tildelt leseren](widget.png "Behold Alle tildelte lister slik at de ansatte også finner nye leseoppgaver senere.")

Dra i prikkene for å flytte komponenten over begge feltene. Dra i nedre høyre hjørne slik at den dekker begge kolonnene. Gi plass til fremdriftslinje, seksjonsfaner og en dokumentrad. Velg **Deaktiver redigering**.

Hvis forhåndsvisningen er tom, sjekker du listen med [Forhåndsvis som leser](../publish/#simulate) før du endrer tildelingene. Administratoren ser sine egne leseoppgaver her.

## 2. Alex finner dokumentet som gjenstår {#open}

Velg *Nord skole* og *Ansatt*. Åpne [Dashbord](https://qmplus.app/module/dashboard), velg **Velg et dashboard → Min arbeidsdag** og se etter merket **Brukertype**.

![Min arbeidsdag med ett gjenstående dokument over meldinger, oppgaver og ukeplan](employee.png "Alex har fullført én av to påkrevde prosedyrer. Den andre har frist 12. januar.")

Velg **Valgfri** for å se *Personalhåndbok*. Gå tilbake til **Gjenstår**. Velg *Melding av ulykker og nestenulykker*. Kontroller tittelen og språket og les dokumentet.

![Den tildelte prosedyren er åpnet og avkrysningsboksen er fortsatt tom](open.png "Alex kan nå lese prosedyren. Lukkes den her, gjenstår det fortsatt én bekreftelse.")

## 3. Alex bekrefter prosedyren {#confirm}

Kryss av for **Jeg bekrefter at jeg har lest dette dokumentet** og velg **Bekreft lesing**. Gå tilbake til dashbordet. Velg **Bekreftet** for å finne begge prosedyrene og datoene.

![Fanen Bekreftet viser begge påkrevde prosedyrer og full fremdrift](confirmed.png "Listen er fullført med to av to. Alex kan fortsatt åpne den valgfrie håndboken.")

## 4. Kontroller resultatet {#test}

- **Alex** finner begge prosedyrene i **Signaturhistorikk**. Er avkrysningsboksen utilgjengelig, [sjekker du at leseren bruker sin egen konto](../permissions/#test).
- **Sam** åpner samme dashbord og har fortsatt én prosedyre igjen. Bekreftelsen fra Alex endrer bare fremdriften til Alex.
- **Kim**, som er leder, kan nå [finne den manglende bekreftelsen i Lesestatus](../leader/).
