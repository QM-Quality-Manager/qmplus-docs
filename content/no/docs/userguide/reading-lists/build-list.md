---
title: "Lag en obligatorisk leseliste for ansatte på en skole"
linkTitle: "Lag en obligatorisk leseliste"
description: "Som leder gir du riktige ansatte to prosedyrer og én valgfri håndbok. Kontroller mottakerne og sett en frist på sju dager."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Leselister", "Skole", "Leder", "Påkrevd lesing"]
search_terms: ["Lag en leseliste", "Vårens leseliste", "Obligatoriske prosedyrer"]
preview_image: "builder.png"
audience: "admin"
weight: 14
group: 4
tutorial: true
---

Kim er leder ved Nord skole. Før vårsemesteret skal Alex og Sam lese to prosedyrer i løpet av en uke. De skal også kunne slå opp i personalhåndboken uten å bli purret på en tredje bekreftelse.

**Målet** er en forhåndsvisning med to lesere og to påkrevde dokumenter hver. Bruk egne publiserte dokumenter når du følger stegene. Hvis du øver, stopper du etter kontrollen av mottakere. Publisering kan tildele arbeid og utløse e-post.

## 1. Opprett vårens liste {#create}

Sjekk [lederens tillatelser](../permissions/#test) i avdelingen. Kontroller at alle tre dokumentene finnes i [publisert versjon](../../document-lifecycle/read/).

1. Åpne **Administrator → [Leselister](https://qmplus.app/module/admin/reading-lists)**. Søk etter *våren 2027* for å unngå en dobbeltføring.
2. Velg **Opprett leseliste**. Kall listen *Obligatorisk lesing – våren 2027*. Skriv *Les de to prosedyrene før skolestart* i beskrivelsen.
3. Velg *Nord skole*, avgrens synligheten til denne avdelingen og velg **Opprett leseliste**. Kim er innholdseier i eksemplet.

![Opprett leseliste for Nord skole med navn og en kort beskrivelse](create.png "Avdelingen angir listens omfang. I de neste stegene bestemmer du hvilke ansatte som får listen.")

## 2. Legg til de tre dokumentene {#content}

Velg **Legg til seksjon**, skriv den første overskriften nedenfor og bekreft. Bruk **Dokumenter** i seksjonen for å velge den publiserte prosedyren. Gjenta for de to neste radene.

| Seksjon | Dokument | Påkrevd lesing |
| --- | --- | --- |
| Beredskap | Evakueringsrutine | Ja |
| Helse, miljø og sikkerhet | Melding av ulykker og nestenulykker | Ja |
| Tilleggsinformasjon | Personalhåndbok | Nei |

Velg **Rediger** ved håndboken, fjern avmerkingen for **Påkrevd lesing** og velg **Ferdig**. Sjekk de to prosedyrene på samme måte, men behold avmerkingen. Dra seksjonene i rekkefølgen over og velg **Lagre utkast**.

![Vårens liste med tre navngitte seksjoner og håndboken merket som valgfri](builder.png "Kontroller merkingen under titlene. To dokumenter skal være påkrevd og ett valgfritt.")

## 3. Velg de ansatte ved denne skolen {#readers}

1. Åpne **Velg lesere → Avanserte utvalgsregler**. Under **Tildeling** velger du **Dynamisk** slik at nye ansatte som oppfyller vilkårene, også kan komme med.
2. Velg **Legg til mottakerregel**. I samme regel velger du *Ansatt* under **Brukertyper**, slår på **Begrens regelen til avdeling** og velger bare *Nord skole*.
3. La **Alle innenfor listens synlighet** stå uten avmerking. Sjekk at ingen egen regel omfatter hele skolen. Velg **Ferdig**.

![Én kombinert regel som krever både Ansatt og Nord skole](audience.png "Alex og Sam har brukertypen Ansatt ved Nord skole. Kim har bare brukertypen Leder her.")

Kommer Kim også med, sjekker du hver [mottakerregel](../readers/#combine). En egen regel for hele skolen tar også med personer som mangler brukertypen Ansatt.

## 4. Sett frist og påminnelser {#deadline}

Under **Lesefrist** velger du **Dager etter tildeling** og skriver **7** kalenderdager. Tildeling 5. januar gir frist 12. januar. Under **Flere innstillinger** sjekker du tidssonen, beholder ny bekreftelse ved vesentlige endringer og aktiverer planlagt e-postoppfølging med sju dagers intervall i dette eksemplet. Velg **Ferdig** og lagre.

Intervall for påminnelser og lesefrist har egne innstillinger. Hvis dere foretrekker å følge opp enkeltpersoner, lar du planlagt oppfølging være av og bruker [manuell oppfølging](../follow-up/#preview).

## 5. Kontroller før publisering {#test}

Velg **Forhåndsvisning → Forhåndsvis som leser**. Velg skolen og Alex. Sjekk alle tre titlene og at to er påkrevd. Gjenta for Sam. Sjekk at Kim faller utenfor regelen. Hvis en leser ser færre dokumenter, [sjekk tilgangen](../troubleshooting/#missing) før du endrer målgruppen.

Gå tilbake til innholdet og velg **Se gjennom og publiser → Vis konsekvenser for leserne**.

![Konsekvenser ved publisering med Alex og Sam og to påkrevde dokumenter hver](impact.png "For en ny liste går hver person fra null til to påkrevde dokumenter. Til sammen forventer vi fire bekreftelser.")

**Øvelsen er ferdig.** Forhåndsvisningen skal vise Alex og Sam med to påkrevde dokumenter hver. Rett utkastet og sjekk på nytt hvis tallene avviker. La listen stå som utkast. Nå kan du [følge Alex i skjermbildene](../employee/) eller [lese rapporten til Kim](../leader/). Utkastet gir ingen leseoppgaver.

**For en reell liste** velger du **Publiser** når mottakere og antall stemmer. Åpne **Lesestatus** på den publiserte raden og [sjekk tildelingene etter neste kontroll av lesekrav](../status/).
