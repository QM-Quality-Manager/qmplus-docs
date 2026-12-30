---
title: "Lag et lederdashbord for oppfølging av avdelingen"
linkTitle: "Dashbord for ledere"
description: "Samle forfalte saker, eskalerte meldinger og ufullførte aktiviteter til avdelingsmøtet. Finn personen og oppgaven som trenger oppfølging."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Dashbord for brukertyper", "Leder", "Avdeling", "Forfalte saker", "Eskalering", "Aktivitetsrapport"]
search_terms: ["lederdashbord", "avdelingsleder", "frister", "oversikt", "fullføringsgrad", "ukemøte"]
preview_image: "leader.png"
audience: "admin"
tutorial: true
weight: 13
group: 3
---

Det er 15. desember. På morgenmøtet trenger lederen svar på tre spørsmål. Hvilke saker har passert fristen? Hvilke meldinger er eskalert? Hvem mangler fortsatt trappekontrollen? Lag *Avdelingsoversikt* slik at lederen kan finne svarene på samme sted.

![Avdelingsoversikt med en forfalt sak om rekkverket, en eskalert melding og én av to kontroller fullført](leader.png "Les fristen øverst. Bruk feltene under til å undersøke eskaleringer og manglende svar hver for seg.")

## Start med lederens brukertype {#create}

1. Gå til **Administrator → Brukere og avdelinger → [Brukertyper](https://qmplus.app/module/admin/user-management/usertypes)**. Åpne *Leder* eller tilsvarende [lagrede brukertype](../../user-types/create/). Velg **Dashboards**.
2. Velg **+**, skriv *Avdelingsoversikt* i **Dashbordnavn** og velg **Ny**. Velg **Aktiver redigering → Konfigurer**. Still inn **Avdeling og synlighet** for lederne som trenger dashbordet. Lagre endringene og behold to kolonner.
3. Sjekk [tilgangen til dashbord](../create/#access). Finn én sak og én aktivitet som lederen allerede kan åpne. Bruk dem til å kontrollere resultatet etterpå.

Synligheten avgjør hvem som får se oppsettet. Hver komponent tar hensyn til avdelingsutvalget sitt og leserens tilgang. I dette eksemplet ser **Forfalte saker** på gjeldende avdeling. **Eskalerte Saker** tar også med underavdelinger. Sammenlign enkeltsaker før du legger sammen tall.

## Plasser fristene øverst {#deadlines}

Velg **Legg til ny komponent → Avdelingsinfo → Legg til**. Skriv *Frister* i **Komponentnavn**. Behold **Forfalte saker** og **Avdelingssaker**. Velg **Lagre komponent**. La tabellen fylle begge kolonnene slik at fristen er synlig.

Velg **Forfalte saker → Meldinger** og finn *Løst rekkverk*. Fristen var 13. desember, og saken er fortsatt åpen. Åpne saken og sjekk hvem som er saksbehandler og hva neste steg er. Bytt til **Avdelingssaker** for å finne en åpen melding med frist frem i tid. Bytt sakstype til **Tiltak** for å følge opp tiltakene for seg.

## Sjekk ukens eskalerte meldinger {#escalations}

1. Velg **Legg til ny komponent → Eskalerte Saker → Legg til** og gi komponenten navnet *Eskalerte meldinger*.
2. Velg **Melding** som **Sakstype**. Under **Periode** velger du **Oppdatert på → Siste… → 7 dager**. Dagen i dag er med. Velg **Lagre komponent**.
3. Åpne en melding for å se hvorfor den ble eskalert. Sammenlign saksnummer og frist med *Frister*. En eskalert sak kan fortsatt være innenfor fristen, og samme sak kan stå i begge listene.

![Innstillinger for eskalerte meldinger oppdatert de siste sju dagene](escalated-options.png "Perioden gjelder Oppdatert på. Utvid perioden hvis du leter etter en eldre eskalering. Sjekk historikken for å se når saken ble eskalert.")

## Finn trappekontrollen som mangler {#activities}

Velg **Legg til ny komponent → Aktivitetsrapport → Legg til**. Kall komponenten *Oppfølging av aktiviteter*, velg tittelfarge og lagre. Dra i nedre høyre hjørne slik at de to nye komponentene blir én kolonne brede. Dra i prikkene øverst til venstre for å plassere dem ved siden av hverandre under *Frister*. Velg **Deaktiver redigering**.

På *Ukentlig trappekontroll* betyr **1/2 fullført** den 15. desember at ett av to forventede svar er registrert. Åpne rapporten for aktiviteten. For å finne svaret som mangler, går du til [aktivitetsstatus → Etter aktivitet](../../activity-follow-up/status-activities/#entry), utvider trappekontrollen og sammenligner deltakerne for **15. desember**.

I eksemplet fullførte begge kontrollen 8. desember. For begge datoene samlet blir resultatet **3/4 (75 %)**. For 15. desember alene blir det **1/2 (50 %)**. Sjekk om fristen er gått ut før du følger opp det ene svaret som mangler.

## Prøv dashbordet i et kort møte {#test}

Velg riktig avdeling og *Leder* som aktiv brukertype. Åpne [Dashbord](https://qmplus.app/module/dashboard) og velg **Velg et dashboard → Avdelingsoversikt** med merket **Brukertype**.

| Be lederen finne | Hvis resultatet er uventet |
| --- | --- |
| Saksbehandleren for den forfalte saken om rekkverket | Sjekk sakstype, avdeling, status og frist. Åpne samme sak i [arkivet](../../case-handling/archive/) for å sjekke tilgangen. |
| En bestemt eskalert melding | Sjekk perioden for oppdatering og om meldingen tilhører en underavdeling. |
| Den ene trappekontrollen som mangler | Sammenlign dato, deltakere og avdeling. Fjern eventuelle personfiltre i statusrapporten. |

For ansatte som skal følge opp sitt eget arbeid, kan du [lage Min arbeidsdag](../employee/).

Ved obligatorisk lesing bruker du [Lesestatus for å følge opp avdelingen](../../reading-lists/leader/). Komponenten Leselister viser leserens egne oppgaver.
