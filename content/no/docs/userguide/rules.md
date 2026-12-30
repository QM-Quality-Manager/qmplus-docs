---
title: "Administrator/Regler"
linkTitle: "Regler"
description: "Finn arbeidsflytregler og varslingsregler i den tidligere administratorvisningen."
lead: "Finn arbeidsflytregler og varslingsregler i den tidligere administratorvisningen."
weight: 23
draft: false
toc: true
date: 2020-10-06T08:48:57+00:00
lastmod: 2026-12-30
tags: ["Regler", "Arbeidsflyt"]
search_terms: ["Regeloversikt"]
---

> [Åpne den nye veiledningen for regler](../rules-workspace/) for å lage arbeidsflytregler og varslingsregler og teste dem i simuleringen.

<span class="bookmark" id="rules-listing" aria-hidden="true"></span>

## Regeloversikt

{{< zoomableImage src="images/rules/rules_1.png" caption="Regeloversikt" >}}

{{< zoomableImage src="images/rules/rules_2.png" caption="Regelliste" >}}

Det finnes to hovedkategorier regler.

| Type | Beskrivelse |
| --- | --- |
| `Workflow rules` | Regler som gjelder saksbehandling. |
| `Notification rules` | Regler som gjelder sending av varsler basert på saksbehandling. |

<span class="bookmark" id="create-workflow-rules" aria-hidden="true"></span>

## Opprett arbeidsflytregler

{{< zoomableImage src="images/rules/rules_3.png" caption="Opprett arbeidsflytregel" >}}

En arbeidsflytregel er en regel som tas med i behandlingen av en sak. Følgende regelkategorier er tilgjengelige.

| Regelkategori | Beskrivelse |
| --- | --- |
| `Approve Action` | Lar deg definere mulige saksbehandlere for `Approve Action` basert på et sett med avgrensninger. Brukere som matcher filtrene legges til i listen over mulige godkjennere i tiltak som matcher filtrene. |
| `Early case handlers` | Brukere som brukes til `early case handling` hvis arbeidsflyten er aktivert for tidlig saksbehandling og regelen matcher. |
| `Extra case handlers` | Ekstra saksbehandlere for skjemaer som matcher regelen. |
| `Override case status when category selected` | Overstyr `Starting`-saksstatus basert på valgt kategori. Dette kan for eksempel brukes til å lukke saker automatisk hvis en bestemt kategori markeres som lukket. |

Mulige sakstyper er `Message`, `Action`, `Document`, `Hearing` og `Audit`.

Følgende filtre er tilgjengelige for å matche regelen.

> Tilgjengelige filtre avhenger av valgt `Rule Type` og `Case Type`.

| Filtertype | Beskrivelse |
| --- | --- |
| `Departments` | Filtrer etter hvor entiteten er registrert. |
| `Forms` | Filtrer etter skjematyper. |
| `Category groups` | Filtrer etter kategorigrupper. |
| `Priorities` | Filtrer etter prioritet. |

{{< zoomableImage src="images/rules/rules_4.png" caption="Regelfiltre" >}}

{{< zoomableImage src="images/rules/rules_5.png" caption="Regeloppsett" >}}

{{< zoomableImage src="images/rules/rules_6.png" caption="Valg for regel" >}}

{{< zoomableImage src="images/rules/rules_7.png" caption="Lagre regel" >}}
