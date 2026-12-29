---
title: "Velg arbeidsflyt for en skjematype"
linkTitle: "Velg arbeidsflyt for en skjematype"
description: "Koble skolens avvik til en arbeidsflyt for meldinger før du bygger skjemaet."
weight: 1
group: 0
tags: ["Lag et avviksskjema", "Skjematyper", "Lag en skjematype"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne Skjematyper i QM+](https://qmplus.app/module/admin/forms-hub/form-types).

## Lag en skjematype {#steps}

![Ny skjematype med arbeidsflyt, farger og beskrivelse](form.png "Velg arbeidsflyt under tittelen. Den styrer hvordan sakene fra disse skjemaene behandles.")

1. Åpne **Administrator → Skjema og data → Skjematyper**. Søk etter *HMS-avvik* under **Alle**. Kontroller arbeidsflyten før du bruker en type som flere skjemaer deler.
2. Velg **Ny** for en egen type. Skriv *HMS-avvik*, legg til språkversjoner med flagget og velg en farge som er lett å kjenne igjen.
3. Under **Arbeidsflyt** velger du *Avviksbehandling*. Hvis den mangler, sjekk at [arbeidsflyten](../../workflow-designer/use/) er aktiv og gjelder meldinger. Tiltaket for reparasjon kan ha en egen arbeidsflyt.
4. Se gjennom **Standard skjema felter**. Ta med hendelsesdato og beskrivelse hvis alle nye skjemaer trenger dem. Bruk risikovalget for en type beregnet på risikovurdering.

## Kontroller resultatet {#check}

Velg **Lagre** og kontroller kolonnen Arbeidsflyt. Åpne et [nytt skjema](../forms/) og velg typen. Kontroller hvilke felt du får. Se på oppsettet i hvert eksisterende skjema før du legger til grunn at det er endret.
