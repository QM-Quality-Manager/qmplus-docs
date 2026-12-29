---
title: "Endre en aktivitet"
linkTitle: "Endre en aktivitet"
description: "Finn en lagret aktivitet, flytt én vernerunde eller endre de gjenstående datoene i en serie."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Aktiviteter","Aktivitetsplan","Periodiske aktiviteter"]
preview_image: "scope.png"
weight: 6
group: 1
---

## Åpne datoen du vil endre {#find}

I **Aktivitetsplan** velger du aktiviteten på ønsket dato og deretter **Åpne aktivitet**. Husker du ikke datoen, kan du bruke [Søk aktiviteter](https://qmplus.app/module/calendar/search-activities/).

1. Skriv en del av navnet i **Aktivitetsnavn**, for eksempel *Nord skole*, eller velg en kalender. Velg **Søk**.
2. Trykk på antall oppføringer eller pilen til høyre for å utvide treffet. Velg **raden med riktig dato** for en periodisk aktivitet. De seneste datoene står øverst.
3. Sjekk **Aktivitetsdetaljer** og velg **Endre** øverst. Mangler knappen, kan du sjekke tilgangen [Aktivitetsadministrator (ID 66)](../../../references/permissions/#role-66).

![Søketreff med fire vernerunder i januar, med den siste datoen øverst](search.png "Velg raden for 12. januar for å åpne den andre vernerunden. Trykker du på selve navnet, kan du få opp en annen dato.")

![Aktivitetsoversikt med Endre ved siden av Slett øverst](details.png "Endre åpner fanene Oversikt, Oppgaver og Deltakere for den lagrede aktiviteten.")

## Flytt bare én vernerunde {#one}

Vernerunden 12. januar skal starte en time senere. Behold aktivitetstypen **Periodisk**. Under **Tidsplan** sjekker du at **Første dato** viser 12. januar. Endre sluttiden til kl. 11.00 og starttiden til kl. 10.00. La gjentakelsen og avslutningen stå uendret.

![Valgt dato 12. januar med nytt tidspunkt kl. 10.00–11.00](move.png "Første dato viser forekomsten du åpnet. Sjekk datoen før du gjør endringen.")

Velg **Lagre**, ta stilling til om du vil [varsle deltakerne](../save/#email) og velg **Lagre** igjen. I **Lagre endringer for** beholder du **Denne hendelsen** og velger **Save**. Sjekk i Aktivitetsplan at vernerunden 12. januar starter kl. 10.00 og den 19. januar kl. 09.00.

## Velg hvilke datoer du vil endre {#scope}

Har aktiviteten typen **Enkelt**, endrer du opplysningene, lagrer, bekrefter valget for e-post og bekrefter **Denne hendelsen**. For en **Periodisk** aktivitet får du tre valg i det siste vinduet.

![Lagre endringer for med Denne hendelsen valgt, en dato ved det midterste valget og Alle hendelser](scope.png "Datoen ved det midterste valget er den opprinnelige startdatoen for forekomsten du åpnet. Knappene i dette vinduet heter Cancel og Save.")

| Valg | Hva skjer med tidsplanen? |
| --- | --- |
| **Denne hendelsen** | Endrer start og slutt for den valgte forekomsten. Bruk dette når én vernerunde skal starte senere. |
| **Midterste valg** (denne og fremtidige hendelser fra datoen som vises) | Beregner tidsplanen på nytt fra og med datoen som vises. Velg dette for å endre mønsteret fra 12. januar og beholde 5. januar som før. |
| **Alle hendelser** | Beregner kommende datoer på nytt fra nå av. Tidligere datoer blir stående. Valget kan påvirke kommende vernerunder før den du åpnet. |

Er datoen feil eller mangler den, velger du **Cancel** og åpner riktig rad. Har serien et fast antall forekomster, teller tidligere forekomster med i antallet. Sjekk siste dato og datoer der deltakerne allerede har levert svar.

## Endre instruksjoner eller deltakere {#shared}

Bruk **Oversikt** for navn og beskrivelse, [Oppgaver](../tasks/) for instruksjoner og [Deltakere](../participants/) for å endre hvem som skal være med. Se over [påminnelsen](../save/#reminder) hvis du endrer tidspunktet.

> **Flere datoer deler opplysninger om aktiviteten.** Med **Denne hendelsen** endrer du tidspunktet for én forekomst. Endringer i navn, instruksjoner, deltakerutvalg eller påminnelse kan gjelde flere datoer. Vurder en [egen aktivitet](../create/) hvis én vernerunde skal ha andre deltakere eller en annen oppgave.
