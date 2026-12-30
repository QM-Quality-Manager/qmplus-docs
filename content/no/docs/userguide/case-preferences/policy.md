---
title: "Spor et manglende varsel"
linkTitle: "Spor et manglende varsel"
description: "Kontroller hendelse, kanal, overstyringer og mottaker før du endrer virksomhetens policy."
weight: 2
group: 0
tags: ["Saksinnstillinger og varsling", "Varslingspolicy", "Følg én forfalt melding"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
search_terms: ["Hvorfor fikk jeg ikke varsel", "Mangler varsel"]
---

[Åpne Varslingspolicy i QM+](https://qmplus.app/module/admin/preferences/notification-policy).

## Følg én forfalt melding {#steps}

![Varslingspolicy med fanene Standarder og Hendelser](policy.png "Sjekk standardene først. Åpne deretter Hendelser for å kontrollere et enkelt varsel.")

1. Åpne **Varslingspolicy → Standarder**. Sammenlign **Standard på**, **Standard av** og **Deaktivert**. De to første angir et utgangspunkt. Deaktivert slår av levering. Sjekk egne valg for om arbeidsflyter, skjemaer eller brukere kan endre valget.
2. Finn **Sak forfalt** under **Hendelser** og følg raden til **E-post**. En arvet verdi bruker gjeldende standard. Velger du arv igjen, fjernes den aktuelle overstyringen. Kombinasjoner som ikke støttes, kan ikke sende varsler.
3. Sjekk om den som utløste hendelsen er utelatt. Sammenlign [mottakere i arbeidsflyten](../../workflow-designer/notifications/), varsler i skjemaet og mottakerens egne valg. Nye, endrede, fullførte og avbrutte oppgaver har normalt varsling av som utgangspunkt.
4. Lagre endringene. Kontroller en ny hendelse med en annen testmottaker. Kommer varselet i løsningen, men ikke på e-post, sjekk [utgående e-post](../email/) og mottakeradressen.

## Hva betyr standardvalget? {#defaults}

| Standardvalg | Virkning |
| --- | --- |
| Standard på | Varsling er på i utgangspunktet. Sjekk om noen har overstyrt valget. |
| Standard av | Varsling er av i utgangspunktet. Sjekk om den kan slås på for hendelsen og kanalen. |
| Deaktivert | Varsling er slått av. Det hjelper ikke å endre mottakerens eget valg. |

## Kontroller resultatet {#check}

**Tilbakestill policy virker straks.** Valget fjerner virksomhetens standarder og unntak for hendelser og kanaler. Innstillingen for brukeren som utløser hendelsen, beholdes. Endre den aktuelle raden hvis bare én hendelse er feil.
