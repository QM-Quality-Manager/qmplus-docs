---
title: "Bestem hvilke veier saken kan ta"
linkTitle: "Overganger"
description: "Lag tydelige handlinger for saksbehandleren og kontroller hvilken status hver handling fører til."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Overganger", "Gjenåpning av saker", "Lukking av saker"]
preview_image: routes.png
weight: 6
group: 1
---

## Les overgangene fra venstre mot høyre

Åpne **Struktur → Overganger**. Finn radene der **Fra** er statusen saken har nå. **Navn** er handlingen, **Til** er resultatet og **Dialog** viser hva brukeren får opp underveis.

![Overgangslisten med seks rader og dialog på Avvis](routes.png "I den utvidede arbeidsflyten har Ny to mulige veier. Bare Avvis ber om en begrunnelse.")

Se alltid på fra-statusen når to overganger har samme navn. *Planlegg tiltak* fra *Ny* kan be om opplysninger selv om *Planlegg tiltak* fra *Til behandling* ikke gjør det. Hver rad har egne innstillinger.

## La saksbehandleren gjenåpne en sak {#reopen}

En ny kontroll viser at håndløperen fortsatt sitter løst. Gi saksbehandleren anledning til å fortsette behandlingen.

1. Velg **Ny overgang** og skriv *Gjenåpne* i **Overgangsnavn**.
2. Velg *Lukket* i **Fra status** og *Til behandling* i **Til status**.
3. La **Dialog** stå tom, eller [legg til en dialog](../dialogs/) hvis dere vil vite hvorfor saken åpnes igjen.
4. Velg **Lagre endringer** i sidepanelet. Hvis du bygger en ny arbeidsflyt, lagre også øverst.

I **Diagram** skal du se en pil tilbake til *Til behandling*. Den gir ingen vei fra *Avvist*. Opprett en egen overgang derfra hvis også avviste saker skal kunne behandles på nytt.

## Kontroller særtilfellene

- En overgang kan føre tilbake til samme status, for eksempel for å registrere en ny vurdering uten å flytte saken videre.
- Fra en status i gruppen **Lukket** eller **Slettet** kan du ikke velge **I tiltaksprosess** som mål. Gjenåpne saken til en arbeidsstatus før du planlegger tiltaket.
- Hvis du endrer **Fra status**, kontroller **Til status** og eventuell tilknytning til et tiltak på nytt.

Når du endrer en eksisterende overgang, bruk blyanten på riktig rad. For å finne en deaktivert overgang, velg **Alle**. [Slik kontrollerer du forbindelsene i diagrammet](../diagram/).
