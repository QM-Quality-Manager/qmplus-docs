---
title: "Hvem kan melde avvik og hvem kan åpne saken?"
description: "En lærer kan melde fra om et løst rekkverk mens et mindre team undersøker saken. Skjemaet og saken har hver sine tilgangskrav."
date: "2026-12-30"
lastmod: "2026-12-30"
tags: ["Skjemaer", "Sakstilgang", "Egendefinerte roller"]
search_terms: ["Skjematilgang og sakstilgang", "Hvem kan melde avvik", "Hvem kan åpne et avvik", "Hvorfor får jeg ikke åpnet saken"]
audience: "admin"
weight: 20
---

## Skjemaet er utgangspunktet {#form}

Tenk deg at skolen legger rollen *Skjermede avvik* på selve skjemaet. Da trenger læreren rollen for å bruke skjemaet. Dette passer for et team som melder egne avvik. Det forklarer også hvorfor læreren kan miste muligheten til å melde fra om en fare.

Skal alle ansatte kunne melde fra, beholder læreren vanlig tilgang til skjemaet. En egen liste på skjemaet kan gi **nye meldinger** teamets rolle. [Bryteren for nye meldinger](../../references/custom_permissions/#oversikt) avgjør hvilken liste som brukes. Er bryteren på og den nederste listen tom, gir skjemaet ingen standardrolle.

## Saken har sin egen historikk {#case}

En saksbehandlerregel som treffer, kan erstatte standardrollene når meldingen fordeles. Endrer noen skjemaet senere, beholder saken rollene som er lagret på den. Dermed kan to meldinger fra samme skjema ha ulike krav. Dagens skjematilgang kan også påvirke hvem som får åpne en eldre sak.

Sam har teamets rolle via en brukertype. Alex kan behandle vanlige meldinger i samme avdeling. Får Alex en lenke fra Sam, har Alex adressen til saken. QMPlus [sjekker fortsatt tilgangen til Alex](../../references/case_access/), blant annet rollene på saken.

Melderen ser kanskje bare enkelte opplysninger. For å sammenligne tilgangen kan du [la to vanlige saksbehandlere åpne samme testsak](../../userguide/permissions/restrict-deviations/#verify).
