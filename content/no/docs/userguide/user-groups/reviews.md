---
title: "Velg deltakere til en høring eller revisjon"
linkTitle: "Høringer og revisjoner"
description: "Forhåndsvis en gruppe, velg hvem som skal delta og kontroller e-postvarslingen før du oppretter saken."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Brukergrupper","Dokumenter","Medlemskap","Høringer","Revisjoner"]
preview_image: "hearings-dialog.png"
weight: 6
group: 1
---

## Start i en dokumentsak {#start}

Åpne dokumentsaken for *HMS-rutiner* i [Saker → Dokumenter](https://qmplus.app/module/case/document). Bruk siste versjon. Velg handling etter hva du skal gjøre.

| Oppgave | Åpne |
| --- | --- |
| Hent inn synspunkter på et forslag til rutine | **Høring → Ny høring** |
| Start en formell gjennomgang av dokumentet | **Revisjon → Ny revisjon** |

![Høringsfanen med Ny høring og status for aktiv høring](hearings.png "Hvis en høring allerede er aktiv, kan du åpne den for å følge diskusjonen.")

Muligheten til å starte en ny sak avhenger av tilknyttet arbeidsflyt og om det allerede pågår en høring eller revisjon av samme type. Hvis fanen mangler, sjekker du sakstilgangen og dokumentets arbeidsflyt med administratoren.

## Velg og forhåndsvis én gruppe {#preview}

1. Angi tittel og eventuelt beskrivelse. Sjekk eieravdeling, saksbehandler og godkjenner. Disse velges uavhengig av deltakerne.
2. Under deltakere velger du **Velg brukergruppe**. Søk etter *HMS-koordinatorer* og sjekk beskrivelsen. Mangler fanen, bør du kontrollere at en aktiv gruppe er tilgjengelig fra avdelingen du står i.
3. Velg **Forhåndsvisning**. Kontroller gruppenavnet, kriteriene og **Valgte brukere**. Last inn flere navn hvis valget vises. Lukk forhåndsvisningen for å gå tilbake.
4. Hvis du vil velge personene enkeltvis, bytter du til **Velg brukere** og velger dem der. Bare den aktive deltakerfanen brukes. Listene fra de to fanene slås ikke sammen.

![Høring med HMS-koordinatorer valgt og avkrysset e-postvarsling](hearings-dialog.png "Kontroller både deltakerfanen og e-postvalget før du oppretter saken.")

![Forhåndsvisning med brukertype og avdeling over de to brukerne som oppfyller kriteriene](preview.png "Forhåndsvisningen viser gjeldende medlemmer. En gruppeadministrator vises bare hvis personen også er medlem.")

## Når mottakerlisten må være helt presis {#recipients}

**Forhåndsvisningen viser gruppemedlemmer. Deltakerlisten kan bli annerledes.** Når du oppretter en høring eller revisjon, kopierer QM+ de navngitte brukerne eller finner personer med en spørring. Ved valg av deltakere må en kombinasjon av avdeling og brukertype finnes i samme tilknytning. [Forhåndsvisningen av gruppen](../query/#match) kan finne treff på tvers av to tilknytninger.

En person som jobber ved Nord skole og bare er HMS-koordinator ved Sør skole, kan for eksempel vises i forhåndsvisningen for Nord skole og likevel falle ut av høringen. Omvendt kan deltakervalget ta med en person med riktig brukertype som mangler den angitte tillatelsen når både brukertype og tillatelse er valgt.

For en fast mottakerliste bruker du **Velg brukere** og sjekker navnene før du oppretter saken. En deltaker i en høring eller revisjon blir ikke automatisk medlem av en gruppe på en mappe. Kontroller [dokumenttilgangen](../access/) separat.

## Kontroller varslingen og opprett saken {#send}

**Send deltakerne e-postvarsling** er avkrysset i utgangspunktet. Kontroller valget før du velger **Ny**. Velg **Avbryt** hvis du bare skulle se på gruppen. Ved revisjon bør du også sjekke saksbehandleren. Lar du feltet stå tomt, sjekker QM+ først hvem som er revisjonsansvarlig før reglene for valg av saksbehandler brukes.

![Revisjon med veiledning om saksbehandler og valgt deltakergruppe](audits-dialog.png "En revisjon har samme gruppevelger og egne innstillinger for saksbehandler.")

Åpne den nye saken og kontroller deltakerlisten. Endrer gruppen seg senere, må du se over deltakerne i selve saken. Endring i gruppen oppdaterer ikke en høring eller revisjon som allerede er opprettet.
