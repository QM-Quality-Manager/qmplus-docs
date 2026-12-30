---
title: "Finn årsaken til en mislykket pålogging"
linkTitle: "Detaljer om feilen"
description: "Sammenlign opplysningene fra påloggingstjenesten med feltet QM+ søkte i, og finn en referanse til brukerstøtte."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
tags: ["Sikkerhet", "Påloggingshistorikk", "OAuth", "Feilsøking"]
preview_image: "details.png"
weight: 3
group: 1
---

Finn det mislykkede forsøket ut fra tidspunktet. Selv om brukeren kom inn senere, må du åpne det opprinnelige forsøket for å finne årsaken til feilen.

[Kjenner du årsaken? Gå til neste kontroll](#velg-neste-kontroll). [Påloggingsreglene](../../organisation-settings/secsettings/) viser innstillingene for virksomheten.

## Åpne detaljene under Status

Rull sidelengs til **Status**. Les årsaken under resultatet. Velg **Detaljer** på raden for det mislykkede forsøket hvis lenken vises. QM+ viser lenken når forsøket har en registrert årsak, opplysninger fra påloggingstjenesten eller diagnostiske trinn.

![Statuskolonnen med en vellykket pålogging og et mislykket OAuth-forsøk med lenken Detaljer](status.png "Velg Detaljer under Ingen samsvarende QMPlus-konto. Raden med vellykket pålogging gjelder et annet forsøk.")

## Følg eksemplet med Sam

Forsøket kl. 08.12 viser **Ingen samsvarende QMPlus-konto**. Sammenlign disse tre feltene i **Detaljer om påloggingsforsøket**.

| Felt | Eksempel | Betydning |
| --- | --- | --- |
| **Identitetsfelt hos påloggingstjenesten** | `email` | Hvilket felt påloggingstjenesten hentet verdien fra |
| **Verdi brukt ved matching** | `sam@example.org` | Verdien QM+ søkte etter |
| **Felt for matching i QMPlus** | `username` | Feltet QM+ søkte i |

![Detaljene viser at e-postadressen ble sammenlignet med brukernavnet, og at referansen er DEMO-0812](details.png "Oppslaget brukte en e-postadresse. Den senere påloggingen viser brukernavnet sam.demo.")

E-postadressen **sam@example.org** og brukernavnet **sam.demo** er ulike. Be den som administrerer pålogging, kontrollere kontoen og hvilke felt som sammenlignes. I dette eksemplet peker feilen mot ulike identitetsverdier. En tilbakestilling av passordet ville ikke endret dem.

## Velg neste kontroll

| Årsak | Hva du kan gjøre |
| --- | --- |
| Ingen konto eller flere kontoer samsvarer | Sammenlign verdien med feltet som brukes i QM+. Sjekk om kontoen finnes før du oppretter en ny. |
| Kontoen er inaktiv | Avklar kontostatusen med den som har ansvar for brukertilgang. |
| Et påkrevd identitetsfelt mangler | Be den som administrerer påloggingstjenesten, sjekke om tjenesten sendte feltet for dette forsøket. |
| Påloggingstjenesten krever et ekstra trinn | Be brukeren starte en ny pålogging og fullføre trinnene tjenesten ber om. |
| Påloggingstjenesten er utilgjengelig eller flere er berørt | Sammenlign tidspunkt og tjeneste på tvers av forsøkene. Send aktuelle referanser til den som administrerer påloggingen. |

## Gi brukerstøtte det de trenger

Noter klokkeslett og tidssone, påloggingstjeneste, feilmelding og eventuell **Referanse for støtte**. I eksemplet er referansen *DEMO-0812*. Opplysninger om trinnet der feilen oppstod, korrelasjons-ID og sporings-ID kan gjøre det lettere å finne samme hendelse. Bare utfylte felt vises.

Oppgi de relevante feltene i virksomhetens brukerstøttekanal. Utelat passord, tokenverdier og uvedkommende rader. Velg **Lukk** for å gå tilbake til tabellen.
