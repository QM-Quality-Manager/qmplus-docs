---
title: "Test hvilke regler og brukere som gir treff"
linkTitle: "Kjør en simulering"
description: "Gjenskap en sak uten å sende den inn. Endre én verdi og sammenlign regler, brukere og advarsler."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Regler", "Simulering", "Testing", "Feilsøking"]
preview_image: simulate.png
weight: 7
group: 3
---

Bruk **Test regler → Simuler meldingsinngang** for å undersøke aktive, lagrede regler. En simulering registrerer ingen sak, tildeler ingen oppgaver og sender ingen varsler. Endringer du ennå ikke har lagret, er ikke med i testen.

## Prøv meldingen med høy prioritet

1. Under **Simuleringskriterier** velger du **Ekstra saksbehandlere** som **Regeltype**. Velg dette først, siden et bytte av regeltype nullstiller de andre kriteriene.
2. Velg **Melding** som **Sakstype** og **Høy** som **Prioritet**. Hvis regelen også angir skjema, avdeling eller kategori, tar du med disse verdiene.
3. Velg **Kjør simulering**. Finn regelen ved hjelp av navnet og se hvilke brukere den gir treff på.
4. Endre bare prioriteten til **Lav** og kjør simuleringen på nytt. Regelen for høy prioritet skal falle bort hvis du lagret den som vist i [din første regel](../first-rule/).

![Simuleringskriteriene viser Ekstra saksbehandlere, Melding og Høy](simulate.png "Et tomt felt i simuleringen kan bety at et vilkår i regelen ikke er oppfylt. Bruk verdiene som ville stått i en reell melding.")

## Finn et manglende vilkår {#orders}

I demokommunen finner regelen *Bestillingsansvarlig* en saksbehandler ved registrering av bestillinger. Prøv gjerne det samme hos dere med en lagret regel som angir både skjema og avdeling.

**Første test.** Velg **Tidlig saksbehandlere**, **Melding** og *Bestillingsskjema*. La **Avdeling** stå tomt og kjør simuleringen.

![Ingen matchende regler, ingen matchende brukere og ingen advarsler](empty.png "Testen ga ingen treff. Null advarsler betyr ikke at alle vilkårene i regelen er oppfylt.")

**Andre test.** Behold skjemaet og velg *Demokommune* i **Avdeling**. Kontroller at **Melding** er valgt, og kjør simuleringen på nytt.

![Bestillingsskjema og avdelingen Demokommune er valgt i testen av tidlige saksbehandlere](order.png "Bruk avdelingen saken registreres på. Det var avdelingen som manglet i den første testen.")

![Én matchende regel, én matchende bruker og ingen advarsler](result.png "Da vi la til avdelingen, fant testen én regel og én bruker. Tallene vil avhenge av reglene hos dere.")

## Les resultatet

| Resultat | Hva bør du se etter? |
| --- | --- |
| **Matchende regler** | Finn riktig regel ved hjelp av navnet. Åpne den for å sammenligne verdiene bak kolonnen **Betingelser**. |
| **Matchende brukere** | Sjekk personen og regelen som ga treffet. Flere regler kan gi hver sin rad for samme person. |
| **Regeladvarsler** | Se etter merknader i regellisten. Et gammelt skjema, en avdeling eller en bruker kan kreve oppfølging. |

Et vilkår som ikke ble vurdert, lå utenfor kriteriene i regelen. Når du tester en [startstatus](../initial-status/), sjekker du selve statusen. Ved eskalering kan avdelingshierarkiet gi treff på en person selv om ingen eskaleringsregel passer.
