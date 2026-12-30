---
title: "Forhåndsvis, kontroller mottakere og publiser"
linkTitle: "Forhåndsvis og publiser"
description: "Sammenlign visningen for én leser med hele mottakerlisten før du publiserer en leseliste."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Leselister", "Publisering", "Simulering", "Tilgang"]
search_terms: ["Forhåndsvis som leser", "Konsekvenser for leserne", "Publiser liste"]
preview_image: "impact.png"
audience: "admin"
weight: 8
group: 1
---

Gjør to kontroller før du publiserer. Se først innholdet som en leser. Sammenlign deretter personene og lesekravene som blir berørt.

## Se listen som en ansatt {#simulate}

1. Velg **Forhåndsvisning** i redigeringen. Sjekk overskrifter, veiledning, rekkefølge og merking av påkrevd og valgfri lesing. Du kan se endringer før du lagrer.
2. Slå på **Forhåndsvis som leser**. Velg avdeling og person. Start med **Alle aktive medlemskap**.
3. Bytt til **Kun valgt avdeling** hvis personen har flere tilknytninger. Sammenlign samme prosedyre i begge visninger. Gjenta med en person utenfor målgruppen.

![Forhåndsvisning for Alex med tre seksjoner og to påkrevde prosedyrer](sim.png "Du kan kontrollere innholdet for én person uten at det registreres en lesebekreftelse.")

Forsvinner en prosedyre, sjekker du først personens avdeling og brukertype sammen, deretter grupper og dokumenttilgang. Se [manglende leseoppgaver](../troubleshooting/#missing).

## Kontroller målgruppen {#impact}

Gå tilbake til innholdet og velg **Lagre utkast**. Åpne **Se gjennom og publiser**. Når du åpner gjennomgangen, lagres utkastet. Velg **Vis konsekvenser for leserne** for å se hvordan listen påvirker den enkelte.

![Se gjennom og publiser før kontrollen av mottakere](review.png "Sjekk Hvem skal lese og hent konsekvensene for leserne før du velger Publiser.")

Sjekk navnene, hvem som kommer til eller faller ut, antall påkrevde dokumenter per person og eventuelle konflikter. En person kan tilhøre målgruppen og likevel mangle tilgang til et dokument. Hvis et påkrevd dokument har et format som ikke støttes, sjekker du at publisert revisjon har en fil som kan åpnes i QM+. En ekstern lenke alene er utilstrekkelig. Rett årsaken, lagre og gjenta kontrollen.

## Publiser og kontroller resultatet {#verify}

Velg **Publiser** når resultatet stemmer med målgruppen. Publisering kan opprette leseoppgaver og utløse e-postvarsler. Hvis du bare øver, stopper du etter kontrollen av mottakere.

Gå tilbake til **Leselister**, finn raden merket **Publisert** og åpne **Lesestatus**. Sjekk siste kontroll av lesekrav og oppdater rapporten etter behandlingen. Sammenlign [dashbordet](../dashboard/) til én person med [rapporten](../status/).
