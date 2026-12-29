---
title: "Ta med en ekstra saksbehandler"
linkTitle: "Din første regel"
description: "Opprett en arbeidsflytregel for meldinger med høy prioritet og sammenlign med en melding med lav prioritet."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Regler", "Arbeidsflytregler", "Saksbehandlere", "Prioritet"]
preview_image: types.png
weight: 2
group: 0
---

En skole melder om et løst rekkverk som kan føre til personskade. Når melderen velger **Høy**, skal HMS-ansvarlig være tilgjengelig som ekstra saksbehandler. Meldinger med lavere prioritet skal følge vanlig saksgang.

## Gi regelen et navn og velg hva som skal skje

1. Åpne [Regler](https://qmplus.app/module/admin/workflow-hub/rules) og velg **Regler for arbeidsflyt → Opprett arbeidsflytregel**.
2. Skriv *Avvik med høy prioritet* som tittel.
3. Velg **Melding** under **Sakstype**. Nå viser **Regeltype** hvilke valg du har for meldinger.
4. Velg **Ekstra saksbehandlere**. Skriv *Ta med HMS-ansvarlig ved behandling av meldinger med høy prioritet* i **Beskrivelse**.

![Melding er valgt, og listen viser fire regeltyper for meldinger](types.png "Velg Ekstra saksbehandlere for å ta med en person til i saksbehandlingen. Tittelen hjelper administratorer å kjenne igjen regelen.")

## Velg en person

1. Velg **Velg brukere** under **Brukere**. Søk etter HMS-ansvarlig og merk riktig person.
2. Bekreft valget i sidepanelet, for eksempel med **Velg 1 bruker**. Kontroller at navnet vises under **Brukere**.
3. La **Roller** stå tomt i dette eksemplet. [Les om forskjellen på roller og brukere](../rule-types/#roles).

![Egne valg for brukere og roller i en arbeidsflytregel](people.png "Stjernen viser at Brukere er obligatorisk. Feltet er fortsatt tomt hvis du bare velger en rolle.")

## Avgrens regelen før du lagrer

Velg **Legg til filter → Prioriteter → Høy** under **Saksegenskaper**. Kontroller at **Høy** står i feltet. Ordet «høy» i tittelen påvirker ikke hvilke meldinger regelen treffer.

![Høy er eneste valgte prioritet under Saksegenskaper](priority.png "Eksemplet gjelder på tvers av skjemaer og avdelinger. Legg til et filter hvis regelen bare skal gjelde ett skjema eller én skole.")

**Når du lagrer, blir den nye regelen aktiv.** Hvis du øver, kan du gå ut med **Tilbake** og heller bruke [eksemplet med bestillingsskjemaet](../simulate/#orders). Når du vil ta regelen i bruk, velger du **Lagre**. Se etter bekreftelsen og finn regelen under **Aktiv**.

## Sjekk resultatet

Prøv **Ekstra saksbehandlere**, **Melding** og **Høy** under **Test regler**. Se etter regelen din og HMS-ansvarlig. Endre bare prioriteten til **Lav** og kjør testen på nytt. Denne regelen skal forsvinne. Andre regler kan fortsatt gi treff på samme person.
