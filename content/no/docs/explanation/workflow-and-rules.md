---
title: "Hvordan virker arbeidsflyt og regler sammen?"
description: "To meldinger kan gå gjennom de samme trinnene og ha ulike saksbehandlere. Et løst rekkverk på en skole viser forskjellen."
date: "2026-12-30"
lastmod: "2026-12-30"
tags: ["Arbeidsflyter", "Regler", "Saksbehandlere"]
search_terms: ["Forskjell på arbeidsflyt og regel", "Hvem behandler saken", "Hvorfor mangler saksbehandleren", "Fordeling av saker"]
audience: "admin"
weight: 30
---

## Hva kan skje videre? {#workflow}

Et rekkverk er løst. Meldingen starter i *Ny*. Overgangen *Start behandling* flytter den til *Til behandling*. Der blir *Lukk saken* tilgjengelig. **Statusen** viser hvor saken er. En **overgang** angir en mulig endring. En **dialog** kan be om opplysninger underveis, for eksempel en begrunnelse for avvisning.

Med dette oppsettet står meldingen fortsatt i *Ny* når saksbehandleren er kjent. Saksbehandleren må starte behandlingen før saken kan lukkes. [Se de tre statusene i designeren](../../userguide/workflow-designer/first-workflow/).

## Hvem kan bidra? {#rule}

En regel av typen **Ekstra saksbehandlere** tar med HMS-ansvarlig ved høy prioritet. Tenk deg to ellers like meldinger. Den med høy prioritet gir treff. Meldingen med lav prioritet har de samme overgangene, men denne regelen tar ikke med HMS-ansvarlig. En annen regel kan fortsatt gjøre det.

[Regeltypen](../../userguide/rules-workspace/rule-types/) avgjør virkningen. En annen type kan for eksempel endre startstatus ut fra kategori. Ordet «høy» i navnet på regelen påvirker ikke hvilke meldinger den treffer.

## Hvorfor et treff kan overraske {#access}

Simulatoren viser hvilke regler som treffer verdiene du oppgir. Skjemaet kan i tillegg begrense hvilke saksbehandlere du får velge ved registrering. En person i regelen og en rolle som kreves for å åpne saken, har ulike oppgaver. Roller fra en saksbehandlerregel kan også erstatte [rollene fra skjemaet](../form-and-case-access/).

[Øv med meldingen om rekkverket](../../userguide/rules-workspace/first-rule/) eller [test en eksisterende regel](../../userguide/rules-workspace/simulate/).
