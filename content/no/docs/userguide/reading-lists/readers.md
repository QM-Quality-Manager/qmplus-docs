---
title: "Velg hvem som skal lese"
linkTitle: "Velg lesere"
description: "Kombiner avdeling og brukertype, unnta en person og velg hvordan nyansatte skal få leseoppgaver."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Leselister", "Mottakere", "Avdelinger", "Grupper", "Brukertyper"]
search_terms: ["Mottakerregler", "Dynamisk tildeling", "Fast kampanjegruppe", "Unnta lesere"]
preview_image: "audience.png"
audience: "admin"
weight: 5
group: 1
---

Start med navnene du forventer å se. Alex og Sam er ansatte ved Nord skole. Kim vedlikeholder listen, men tilhører ikke målgruppen. Bruk forhåndsvisningen til å sjekke alle tre.

## Velg en enkel målgruppe {#simple}

Åpne utkastet og velg **Hvem skal lese → Velg lesere**. Legg til en avdeling, velg en [brukergruppe](../../user-groups/) eller legg til navngitte personer. Bruk separate valg når det holder at personen oppfyller ett av dem. Sjekk sammendraget for tidligere valg.

![Velg lesere med valg for avdeling, personer og grupper og en kombinert regel](readers.png "Åpne Avanserte utvalgsregler for å se hvilke vilkår som er kombinert.")

## Avgrens én regel til ansatte ved Nord skole {#combine}

1. Åpne **Avanserte utvalgsregler**. Velg **Legg til mottakerregel** hvis du trenger en ny regel.
2. La **Alle innenfor listens synlighet** stå uten avmerking. Velg **Brukertyper** og kryss av for *Ansatt*.
3. I **samme regel** slår du på **Begrens regelen til avdeling**. Velg *Nord skole* og avgrens synligheten til selve avdelingen. La personer og grupper stå tomme.
4. Fjern en eventuell egen regel for hele skolen hvis den bare var et prøvevalg. Sjekk **Unntatte personer**. Velg **Ferdig** og lagre utkastet.

![Avanserte utvalgsregler med én brukertype og én avdeling i samme regel](audience.png "Én kombinert regel treffer ansatte ved denne skolen. To separate regler kan gi flere mottakere.")

Personen må oppfylle alle vilkårene i én regel. Avdelingen og brukertypen må høre til samme aktive [tilknytning](../../users/access/#assign). En som er ansatt ved en annen skole og bare er gjest her, får derfor ikke treff på denne regelen. Det holder å oppfylle én av flere regler. Et uttrykkelig unntak går foran reglene.

## Bestem hvem som kommer med senere {#enrollment}

Under **Tildeling** velger du **Dynamisk** for løpende opplæring. Nye ansatte kan komme med når tilknytningen endres. Velg **Fast kampanjegruppe** for å fastsette gruppen ved publisering. Sjekk [nye mottakere etter fristen](../deadlines/#late) ved fast dato.

## Sjekk tilgangen separat {#access}

En regel velger lesere uten å gi dem dokumenttilgang. Begrensninger på liste, seksjon og element gjelder sammen med [mappetilgangen](../../user-groups/folders/). Under **Forhåndsvisning → Forhåndsvis som leser** sammenligner du en ansatt med en person utenfor målgruppen. [Kontroller begge resultatene](../publish/#simulate) før publisering.
