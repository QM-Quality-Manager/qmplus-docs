---
title: "Les påloggingstabellen og kartet"
linkTitle: "Tabell og kart"
description: "Sammenlign identitet, status, tidspunkt og registrert tilgang på hver rad. Kartet viser steder for den aktuelle resultatsiden."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Sikkerhet", "Påloggingshistorikk", "Påloggingsavdeling", "Kart"]
preview_image: "logins.png"
weight: 2
group: 0
---

I eksemplet ser du to rader for Sam Demo og én markør på kartet. Start med tabellen. Hver rad viser et eget forsøk, selv om navnet og IP-adressen er like.

![Pålogginger med to eksempelforsøk og én markør ved Oslo](logins.png "Bare den vellykkede påloggingen har brukbare koordinater i dette eksemplet. Det andre forsøket vises fortsatt i tabellen.")

## Les opplysningene på raden

| Kolonne | Hva du bør sjekke |
| --- | --- |
| **Bruker**, **Brukernavn**, **E-postadresse** | Sammenlign kontoen med det brukeren har oppgitt. **Konto hos påloggingstjenesten** kan vise kontoen som ble brukt der, selv om QM+ ikke fant en bruker. |
| **Påloggingsavdeling**, **Brukertype ved pålogging** | Disse verdiene ble registrert ved påloggingen. Senere endringer i tilgangen endrer ikke opplysningene på raden. **Ikke registrert** betyr at verdien mangler. |
| **Status**, **Opprettet den** | Sammenlign resultat og tidspunkt for hvert forsøk. Rull mot høyre ved behov. Velg **Opprettet den** for å endre sorteringen. |
| **IP**, **Geografisk plassering** | Sammenlign nettverksadressen og eventuell region eller by. Flere personer kan dele samme adresse og sted. |

## Sammenlign Sams forsøk

| Klokkeslett | Resultat | Registrerte opplysninger |
| --- | --- | --- |
| 08.12 | Mislykket OAuth-pålogging | Påloggingstjenesten oppga en konto. Verken avdeling eller brukertype ble registrert. |
| 08.18 | Vellykket pålogging | Sam logget inn i *Nord skole* som *Rapportleser*. |

Åpne [Detaljer](../details/) på raden for kl. 08.12 for å se hvorfor det første forsøket mislyktes.

## Bruk kartet

Kartet bruker radene på **siden du ser på**. Et forsøk må ha gyldige koordinater for å vises på kartet. Flere markører kan ligge oppå hverandre. Bytt side eller endre antall elementer per side for å se hvordan kartet følger radene.

Bruk **+** og **−** for å zoome. Dra skillelinjen under kartet opp for å gi tabellen mer plass, eller ned for å gjøre kartet større.

En plassering basert på IP-adressen er omtrentlig. Mobilnett eller VPN kan gi en markør langt fra personen. Markøren alene kan ikke fastslå hvor noen befant seg. [MaxMind forklarer begrensningene ved IP-basert plassering](https://support.maxmind.com/knowledge-base/articles/maxmind-geolocation-accuracy).
