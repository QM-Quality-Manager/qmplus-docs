---
title: "Finn igjen en melding etter at saken er overført"
linkTitle: "Finn en savnet melding"
description: "Finn en melding som ble registrert dagen etter hendelsen, selv om en annen avdeling behandler saken. Sjekk originalen før du melder på nytt."
weight: 3
group: 0
tags: ["Meld og behandle et avvik", "Arkiv", "Meldinger", "Hendelsesdato", "Saksavdeling"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
preview_image: "screen-archive.png"
audience: "user"
tutorial: true
---

En lærer oppdager et løst rekkverk **10. desember**. Meldingen blir registrert **11. desember**. Drift tar over reparasjonen. Når læreren ser etter meldinger registrert den 10., ser meldingen ut til å være borte.

Har du saksnummeret? Åpne riktig arkiv i trinn 1, søk etter nummeret og [kontroller originalmeldingen](#check). Hvis du ikke får treff, sjekk [datofeltet](#date) og [avdelingen](#department) før du registrerer på nytt.

## Start i riktig liste {#steps}

1. Åpne [Arkiv → Meldinger](https://qmplus.app/module/case/message) for å finne den opprinnelige meldingen. Har du nummeret til selve reparasjonen, går du til [Arkiv → Tiltak](https://qmplus.app/module/case/action).
2. Skriv et særpreget ord som *rekkverk* i søkefeltet **over tabellen**. Hvis listen er tom, tøm søkefeltet og sjekk hvilke filtre som allerede er i bruk.
3. Velg **Kolonner** og vis beskrivelse, hendelsestidspunkt og registreringsdato. I eksemplet skjedde begge hendelsene den 10. Bare meldingen om rekkverket ble registrert den 11.

![Meldingssaker med løst rekkverk og blokkert rømningsvei registrert på ulike datoer](screen-archive.png "Les de to datoene på samme rad. Hendelsen med rekkverket skjedde 10. desember kl. 09.30 og ble registrert dagen etter kl. 10.00.")

## Velg datoen du kjenner {#date}

Åpne trakten **Juster filtre** ved siden av søkefeltet over tabellen. Har du allerede et datofilter, fjern det med **×** før du prøver et annet datofelt. Noter først innstillingene du vil tilbake til.

| Det du vet | Velg | Dato i eksemplet |
| --- | --- | --- |
| Når læreren oppdaget problemet | **Hendelse på** | 10. desember |
| Når læreren sendte inn meldingen | **Registrert på** | 11. desember |
| Når noen sist endret saken | **Oppdatert den** | Sjekk sakshistorikken |

Velg **Hendelse på → Tilpasset**. Sett både **Fra** og **Til** til 10. desember 2026 og velg **Bruk filtre**. Bytt deretter ut filteret med **Registrert på** for 11. desember. Du skal finne den samme meldingen om rekkverket.

![Filtrering med tilpasset datoperiode for hendelsen](incident-date.png "Her bruker du datoen for hendelsen. Krever du samtidig at meldingen ble registrert 10. desember, forsvinner rekkverket fra listen.")

## Sjekk hvilken avdeling listen følger {#department}

Valget ved siden av trakten avgjør hvordan QM+ bruker avdelingen du står i. Se hva som er valgt før du søker igjen.

- Velg **Meldingsavdeling** for å lete fra skolen der meldingen ble registrert.
- Velg **Saksavdeling** for å lete fra avdelingen som behandler saken. I eksemplet er det Drift hvis selve saken ble flyttet dit. Meldingen kan fortsatt ligge hos skolen selv om Drift fikk reparasjonen.

Har du valgt **Avdelinger** i filterpanelet, fjern det filteret mens du sammenligner. Sjekk avdelingen øverst i QM+ og velg en avdeling du har tilgang til som omfatter saken. Valget endrer listen. Det flytter ingen saker og gir ingen nye tilganger.

## Bekreft at du har funnet originalen {#check}

Åpne raden og sammenlign saksnummer, sted, tidspunkt og historikk. For østtrappen sjekker du hvem som behandler [meldingen](../handler/), og følger lenken til [tiltaket](../actions/). Ta vare på begge numrene.

Finner du fortsatt ikke saken, fjern filtre for **Saksstatus** eller **Sakstatusgruppe** som kan skjule lukkede saker. Hvis menyvalget mangler, be en administrator sjekke [tilgangen til meldinger](../../../references/permissions/#role-230). Oppgi stedet og begge datoene til saksbehandleren før du registrerer på nytt. Gå tilbake til vanlig avdeling og filtre når du er ferdig.
