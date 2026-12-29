---
title: "Finn et forsøk som mangler, eller prøv søket på nytt"
linkTitle: "Manglende treff"
description: "Skill mellom et søk uten treff og en feil som hindret QM+ i å hente historikken."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Sikkerhet", "Påloggingshistorikk", "Filtre", "Feilsøking"]
preview_image: "empty.png"
weight: 4
group: 1
---

Hvis du ser Sams vellykkede pålogging, men ikke det mislykkede forsøket, bør du sjekke hva visningen utelater. Endre én innstilling om gangen så du ser hva som gir utslag.

## Tabellen er tom eller viser bare vellykkede pålogginger

![Meldingen Ingen påloggingshistorikk funnet i tabellen](empty.png "Utvalget ga ingen rader. Både søketeksten og filtrene påvirker resultatet.")

1. Er du inne på brukerens eget kort, går du til [Sikkerhet → Pålogginger](https://qmplus.app/module/admin/security-hub/security) for hele virksomheten.
2. Tøm **Søk**. Fjern filteret **Bruker id**. Et mislykket forsøk hos påloggingstjenesten kan mangle en bruker-ID i QM+.
3. Velg øverste avdeling i navigatoren og **Denne og underordnede avdelingen**. Nå kan også forsøk uten avdeling vises.
4. Sjekk **Datointervall**. Fikk du beskjed like etter midnatt, bør du ta med dagen før. Velg **Bruk filtre**. Krysset ytterst på filterraden fjerner alle aktive filtre.
5. Kontroller sorteringen og bla mellom sidene. Søk på nytt med kontoen hos påloggingstjenesten eller en kjent referanse for støtte.

Eldre oppføringer kan mangle påloggingsavdeling. QM+ kan da bruke brukerens avdelingstilknytning for å ta med radene i et avdelingssøk. Et tomt felt i historikken blir fortsatt stående tomt.

## Kartet mangler markører

Sjekk tabellen og hvilken side du er på. Hvis radene mangler gyldige koordinater, kan du likevel se tidspunkt, status og [tilgjengelige detaljer](../details/).

## Påloggingshistorikken kunne ikke lastes

Velg **Prøv igjen** hvis du får meldingen **Påloggingshistorikken kunne ikke lastes**. Ved gjentatte feil bør du notere avdeling, tidsrom og feilmelding. Be administratoren sjekke tilgangen til påloggingshistorikken og svaret fra tjenesten. En feil ved innlasting sier ingenting om hvorvidt noen forsøkte å logge inn.
