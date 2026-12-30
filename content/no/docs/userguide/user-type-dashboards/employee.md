---
title: "Lag et dashbord for de ansattes arbeidsdag"
linkTitle: "Dashbord for ansatte"
description: "La ansatte melde fra, finne egne oppgaver og åpne ukens aktiviteter fra samme dashbord. Prøv oppsettet med to personer."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Dashbord for brukertyper", "Ansatt", "Mine saker", "Aktiviteter", "Meldingsskjema"]
search_terms: ["ansattdashbord", "medarbeider", "deltaker", "meld fra om fare", "mine oppgaver", "ukeplan"]
preview_image: "employee.png"
audience: "admin"
tutorial: true
weight: 12
group: 3
---

Alex oppdager et løst rekkverk. Fra samme dashbord kan Alex melde fra, finne oppgaven med å følge opp saken og åpne onsdagens trappekontroll. Lag *Min arbeidsdag* én gang for brukertypen *Ansatt*. Hver ansatt får se sine egne oppgaver og aktiviteter.

![Min arbeidsdag med tre skjemaknapper, oppgaven Løst rekkverk og onsdagens trappekontroll](employee.png "Oppgaven har frist 16. desember. Trappekontrollen nedenfor er en egen aktivitet i kalenderen.")

## Opprett Min arbeidsdag {#create}

1. Gå til **Administrator → Brukere og avdelinger** og åpne [Brukertyper](https://qmplus.app/module/admin/user-management/usertypes). Velg *Ansatt* eller brukertypen dere bruker for ansatte. Trenger du en [ny brukertype](../../user-types/create/), lagrer du den og åpner den igjen først.
2. Velg **Dashboards**. Sjekk om dashbordet allerede finnes blant fanene. Velg **+**, skriv *Min arbeidsdag* i **Dashbordnavn** og velg **Ny**. QM+ lagrer dashbordet med en gang.
3. Velg **Aktiver redigering → Konfigurer**. Velg avdeling under **Avdeling og synlighet**. Ta med underavdelinger hvis de skal bruke samme oppsett. Velg **Lagre endringer**. Behold to kolonner.
4. Sjekk at de ansatte har [Dashbord (123)](../../../references/permissions/#role-123). Skal de starte i denne delen av QM+, velger du **Dashbord** som **Standard startside** og lagrer brukertypen. De kan fortsatt velge et annet dashbord.

## Gjør det enkelt å melde fra {#report}

Velg **Legg til ny komponent → Opprett melding → Legg til**. Skriv *Meld fra* i **Komponentnavn**. Velg **Knapper** under **Visningsmodus** og deretter **Lagre komponent**. Har dere mange skjemaer, kan du prøve **Liste** slik at ansatte kan søke.

Åpne *Meld fra om fare* eller deres eget [skjema for HMS-avvik](../../incident-forms/health-safety-deviation/). Sjekk at første spørsmål stemmer. Du kan gå ut uten å sende inn. Overskriften gjelder hele komponenten. Vil du endre hvilke skjemaer som vises, sjekker du publisering, avdeling og [tilgjengelige skjemaer for brukertypen](../../user-types/filters/#cases).

## Skill mellom oppgaver og innsendte meldinger {#tasks}

1. Velg **Legg til ny komponent → Mine saker → Legg til**. Gi komponenten navnet *Min oppfølging*.
2. Behold **Mine oppgaver** og **Åpne meldinger jeg rapporterte**. Fjern avmerkingen for de andre fanene i dette eksemplet.
3. Under **Mine oppgaver → Deltakerroller** velger du **Deltaker**. Slå på **Skjul fullførte oppgaver**. Velg **Lagre komponent**.

![Innstillingene for Mine saker med Deltaker valgt og fullførte oppgaver skjult](employee-options.png "Velg rollen den ansatte har på oppgaven. Hvis ingen roller er valgt, blir oppgavelisten tom.")

En melding Alex har sendt inn, kan stå under **Åpne meldinger jeg rapporterte** selv om Sam har fått oppgaven med å reparere rekkverket. Alex ser oppgaven under **Mine oppgaver** når Alex er deltaker på den. Har de ansatte også ansvar for saksbehandling, kan du [sammenligne de andre rollene](../cases/#mine) før du legger dem til.

## Legg ukeplanen under de to øverste feltene {#layout}

Velg **Legg til ny komponent → Mine aktiviteter → Legg til**, kall komponenten *Denne uken* og lagre. Med en egen komponent for aktiviteter ser Alex hele tiden ukeplanen, også når Alex bytter mellom oppgaver og meldinger.

Dra i nedre høyre hjørne slik at *Meld fra* og *Min oppfølging* blir én kolonne brede. Dra i prikkene øverst til venstre for å plassere dem ved siden av hverandre. La *Denne uken* fylle begge kolonnene under. Gi oppgaven nok høyde til at fristen er synlig. QM+ lagrer plasseringen fortløpende. Velg **Deaktiver redigering**.

## Prøv med Alex og Sam {#test}

Velg riktig avdeling og *Ansatt* som aktiv brukertype. Åpne [Dashbord](https://qmplus.app/module/dashboard) og **Velg et dashboard → Min arbeidsdag**. Se etter merket **Brukertype**.

- **Alex** skal se den åpne meldingen, oppgaven der Alex er deltaker og trappekontrollen Alex er tildelt. Bruk pilene i *Denne uken* for å finne datoen. Velg **I dag** for å gå tilbake.
- **Sam** skal se samme oppsett. Hvis bare Alex er deltaker på oppgaven, skal den være borte fra Sams deltakerliste. Sammenlign med en oppgave Sam vet er tildelt Sam.
- **Mangler hele dashbordet**, [sjekk aktiv brukertype, avdeling og synlighet](../maintain/#check). Mangler bare trappekontrollen, sjekker du dato og deltakere på den aktuelle forekomsten.

Skal en leder følge opp frister og fremdrift i avdelingen, kan du [lage et eget lederdashbord](../leader/).

**Neste øvelse** — [Legg leseoppgaver på Min arbeidsdag](../../reading-lists/employee/) og kontroller en bekreftelse som Alex.
