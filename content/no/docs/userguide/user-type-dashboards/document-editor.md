---
title: "Lag et dashbord for dokumentredaktører"
linkTitle: "Dashbord for dokumentredaktører"
description: "Gi hver redaktør en personlig kø og en oversikt over planlagte revisjoner på samme dashbord. Sjekk hvem som har ansvaret og hvilken frist som kommer først."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Dashbord for brukertyper", "Dokumentredaktører", "Dokumentrevisjoner", "Dokumentsaker", "Frister"]
search_terms: ["redaktørens arbeidsflate", "redigeringskø", "revisjonsdato", "revisjonsansvarlig", "dokumentflyt", "dokumenteier"]
preview_image: "editor.png"
audience: "admin"
tutorial: true
weight: 14
group: 3
---

Alex redigerer *Trappekontroll* og har ansvar for neste revisjon av *Evakueringsplan*. Det ene dokumentet må redigeres innen 17. desember. Det andre skal gjennomgås innen 19. desember. Lag *Redaktørens arbeidsflate* slik at Alex ser begge fristene uten å lete i arkivet.

![Redaktørens arbeidsflate med Trappekontroll i redigeringskøen og Evakueringsplan under Mine revisjoner](editor.png "Den øverste tabellen følger redaktøren på dokumentet. Den nederste følger den som har ansvar for en planlagt revisjon.")

## Åpne den lagrede brukertypen Dokumentredaktør {#create}

1. Start med [brukertypen Dokumentredaktør](../../user-types/document-editor/). Bruk et testdokument der Alex står under **Redaktører**, og et annet med dato for neste revisjon og Alex som revisjonsansvarlig.
2. Åpne **Administrator → Brukere og avdelinger → [Brukertyper](https://qmplus.app/module/admin/user-management/usertypes) → Dokumentredaktør → Dashboards**. Velg **+**, skriv *Redaktørens arbeidsflate* i **Dashbordnavn** og velg **Ny**.
3. Velg **Aktiver redigering → Konfigurer**. Velg avdeling og synlighet for redaktørene. Lagre endringene. Velg én kolonne eller behold to og la hver tabell fylle begge kolonnene.

Lag arbeidsflaten på brukertypen. Et [dokumentdashbord](../../document-dashboards/) brukes til å presentere innhold under **Dokumenter**.

## Vis hver redaktør sin egen kø {#queue}

1. Velg **Legg til ny komponent → Dokumentredaktører → Legg til**. Skriv *Min redigeringskø* i **Komponentnavn**.
2. Velg **Kø** og **Prosess**. La **Oversikt** og **Innsikt** være slått av i dette eksemplet. Behold kolonnene for tittel, status, neste revisjonsdato, forfallsdato, oppdateringsdato og redaktører i køen.
3. Bla ned til **Redaktørutvalg** og velg **Kun meg**. Da følger køen den påloggede redaktøren. Velger du **Valgte redaktører** og krysser av for Alex, får hele teamet en liste filtrert på Alex.
4. Sett perioden for saker som snart forfaller til **7** dager og **Sidestørrelse for kø** til **25**. Velg **Lagre komponent**. Innstillingene fremhever saker og angir hvor mange rader som vises. Datoene på dokumentene er uendret.

![Redaktørutvalg satt til Kun meg med sju dagers periode og 25 rader](editor-scope.png "Velg Kun meg for å gi hver redaktør en personlig kø i det felles oppsettet. Dokumenteieren kan være en annen enn redaktøren.")

Åpne **Kø** for å finne en sak. Bruk **Prosess** for aktive høringer og revisjoner knyttet til dokumentene. Skal du følge den som eier hvert dokument, kan du [sammenligne med Dokumenteiere](../responsibility/#owners).

## Legg til planlagte revisjoner {#revisions}

1. Velg **Legg til ny komponent → Dokumentrevisjoner → Legg til**. Kall komponenten *Mine revisjonsdatoer*.
2. Aktiver **Mine revisjoner**, **Forfalte** og **Forfaller snart**. Dra **Mine revisjoner** øverst slik at den åpnes først. La avdelingens revisjoner og revisjoner uten ansvarlig være slått av i dette eksemplet.
3. Under **Revisjonsansvar** velger du **Bare mine** for både **Forfalte** og **Forfaller snart**. Dette tar med leserens egne revisjoner på tvers av avdelinger så lenge leseren har tilgang til dokumentene.
4. Sett perioden for kommende revisjoner til **7** dager og **Rader per side** til **10**. Velg **Lagre komponent**. Dra i prikkene øverst til venstre for å flytte tabellen under redigeringskøen. Velg **Deaktiver redigering**.

![Innstillingene for dokumentrevisjoner med Mine revisjoner, Forfalte og Forfaller snart valgt](editor-revisions.png "Bare dokumenter med neste revisjonsdato vises. Den første aktive fanen åpnes automatisk.")

## Finn fristen du skal følge opp {#test}

Be Alex velge *Dokumentredaktør* i riktig avdeling. Åpne [Dashbord](https://qmplus.app/module/dashboard) og velg **Velg et dashboard → Redaktørens arbeidsflate** med merket **Brukertype**. Sammenlign disse to dokumentene per 15. desember.

| Hvor ser du? | Hva skal Alex finne? | Hva gjør Alex? |
| --- | --- | --- |
| Min redigeringskø → Kø | *Trappekontroll* har **forfallsdato 17. desember** og **neste revisjonsdato 22. desember**. | Åpne dokumentsaken og sjekk gjeldende trinn i arbeidsflyten. Gjør redigeringen ferdig innen den 17. Sam har ansvar for den planlagte revisjonen. |
| Mine revisjonsdatoer → Forfaller snart | *Evakueringsplan*, versjon 3, skal revideres **19. desember**. | Velg **Åpne sak** for å se dokumentet. Alex kan ha revisjonsansvaret selv om en annen redigerer dokumentet. |

Er køen tom, sjekker du filteret **Alle**, [feltet Redaktører på saken](../../user-types/document-editor/#assign) og leserens tilgang. Mangler en revisjon, sjekker du neste revisjonsdato og hvem som er ansvarlig. En saksfrist alene gir ingen rad i [Dokumentrevisjoner](../revisions/#revisions).

Be til slutt en annen redaktør åpne samme dashbord. Tabellene skal beholde plasseringen, og radene skal følge oppgavene til den som er logget inn.
