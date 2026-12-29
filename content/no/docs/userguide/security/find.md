---
title: "Finn et påloggingsforsøk"
linkTitle: "Finn et forsøk"
description: "Avgrens historikken etter tidspunkt og avdeling før du velger en bestemt bruker."
date: 2026-12-29
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
tags: ["Sikkerhet", "Påloggingshistorikk", "Filtre", "Avdelinger"]
preview_image: "scope.png"
weight: 1
group: 0
---

Sam forteller at det var problemer med påloggingen rundt kl. 08.15 i dag. Begynn med tidspunktet og kontoen Sam forsøkte å bruke. Målet er å finne både forsøket som mislyktes og en eventuell senere pålogging.

## Åpne Pålogginger og velg avdeling

![Sikkerhetsoversikt med egne kort for tokener og påloggingshistorikk](screen-security-overview.png "Bruk sikkerhetskortet til høyre for å se påloggingsforsøk.")

1. Gå til **Administrator → Sikkerhet → Oversikt** og velg **Vis sikkerhet**, eller åpne fanen **Sikkerhet**. Siden har overskriften **Pålogginger**.
2. Sjekk hvilken avdeling som er valgt i navigatoren. Under **Synlighet** velger du **Denne avdelingen** for bare den valgte avdelingen eller **Denne og underordnede avdelingen** for å ta med underavdelinger.
3. Hvis et mislykket forsøk kan mangle tilknytning til en bruker, starter du på øverste nivå i virksomheten og tar med underavdelinger. Da får du også med forsøk uten registrert avdeling eller bruker.

![Valgene under Synlighet ved siden av søkefeltet og filterknappen](scope.png "Begge valgene tar utgangspunkt i avdelingen du har valgt i navigatoren.")

## Avgrens tidsrommet

1. Velg trakten ved siden av **Søk** for å åpne **Filtrering**. Velg **Datointervall**.
2. Velg **I dag** for å undersøke Sams pålogging. For en tidligere hendelse kan du velge **I går** eller **Tilpasset** og angi datoene.
3. Velg **Bruk filtre**. Kontroller de aktive filtrene over resultatene. Der kan du også åpne dem igjen.

![Panelet Filtrering med valgene Bruker id og Datointervall](filters.png "Velg Datointervall først. Filteret Bruker id kan skjule forsøk som QM+ ikke klarte å knytte til en konto.")

![Datointervall satt til I dag i filterpanelet](today.png "I dag gjelder dagen du søker. Velg Tilpasset for å gå tilbake til en bestemt dato.")

## Finn begge forsøkene

Skriv Sams e-postadresse eller brukernavn i **Søk**. Hvis Sam fikk en referanse for støtte ved det mislykkede forsøket, kan du også søke etter den. Tøm søkefeltet hvis en rad du forventer å se, forsvinner.

Rull sidelengs til **Opprettet den** og sammenlign radene rundt kl. 08.15. I eksemplet er forsøket kl. 08.12 og påloggingen kl. 08.18 to forskjellige hendelser. [Les statusen og opplysningene](../read/) på hver rad.

For aktivitet som allerede er knyttet til en kjent konto, kan du legge til **Bruker id** og velge personen. Hvis du har fanen **Sikkerhet** på brukerens eget kort, kan du også se historikken der. Da er brukeren valgt på forhånd, og **Datointervall** er det tilgjengelige filteret.
