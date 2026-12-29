---
title: "Konfigurer en graf eller et kart"
linkTitle: "Grafer og kart"
description: "Sammenlign 14 diagramtyper, lag et stolpediagram og finn ut hvilke saker som kan vises på kartet."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Dashbord for brukertyper","Rapporter","Dashbord"]
preview_image: "chart.png"
weight: 7
group: 1
---

## Graf {#chart}

Vil du vite hvilke avdelinger som har rapportert flest meldinger? Velg **Graf → Legg til → Stolpediagram → Velg diagramtype**. Innstillingene varierer med diagramtypen.

1. Kall komponenten *Meldinger per avdeling*. Bruk tittel og undertittel til å forklare periode eller enhet. Velg farge på tittellinjen.
2. Velg **Meldinger** som enhetstype. Velg **Meldingsavdeling** under **Filtrer avdelinger etter** for denne sammenligningen. Velg **Saksbehandlers avdeling** når du vil undersøke hvem som behandler sakene.
3. Åpne **Grupper etter alternativer**. Grupper etter avdeling, tell registreringene og velg rekkefølge. Under **Filter** angir du periode og andre kriterier for sammenligningen.
4. Juster retning, aksetekster og dataetiketter. Bruk forklaring for flere serier. Slå på **Aktiver klikk for detaljvisning** hvis leseren skal kunne åpne detaljene bak en stolpe.
5. Kontroller forhåndsvisningen og velg **Lagre konfigurasjon**. Sammenlign én stolpe med en saksliste med samme periode, avdeling og filtre.

![Innstillinger for stolpediagram med enhet, forklaring, detaljvisning og forhåndsvisning](chart-dialog.png "Forhåndsvisningen endres med kriteriene. Prøv en lengre periode hvis grafen er tom.")

## Hvilket diagram besvarer spørsmålet? {#types}

![Diagramvelger med stolpediagram og spesialiserte rapporter](chart.png "Søk på navnet eller bruk kategoriknappene. Noen av rapportnavnene er lange.")

| Diagram | Spørsmål du kan undersøke |
| --- | --- |
| Stolpediagram | Hvordan varierer antallet mellom grupper? |
| Syklus- og ledetid | Hvor lang tid tar arbeidet etter oppstart sammenlignet med samlet tid? |
| Saker etter saksstatusgruppe | Hvor mange saker er det i hver hovedfase? |
| Saker etter saksstatus | Hvilken enkeltstatus har flest saker? |
| Opprettet vs fullført | Fullfører vi like mange saker som vi mottar? |
| Tidsbruk-percentiler etter saksstatusgruppe (forespørsel) | Hvor lenge står vanlige og mer tidkrevende saker i en fase? |
| Tidsbruk-percentiler etter saksstatus | I hvilken status oppstår lange ventetider? |
| Akkumulert avdelingsantall | Hvordan utvikler samlet antall saker seg per avdeling? |
| Akkumulert avdelingskostnad | Hvordan summerer registrerte kostnader seg per avdeling? |
| Matrisesummer for kategorigrupper | Hvilke kombinasjoner av kategorigrupper har flest registreringer? |
| Kategoriklynging | Hvilke kategorier forekommer ofte sammen? |
| Boksplott for saksbehandlingstid | Hvor stor er spredningen i behandlingstid hver måned? |
| Trend for saksbehandlingstid | Følger median og gjennomsnitt for tid til lukking hverandre? |
| Spredningsplott for saksbehandlingstid | Hvilke lukkede saker tok uvanlig lang tid? |

Behandlingstid måles fra registrering til lukking. Noen få langvarige saker kan trekke gjennomsnittet opp selv om medianen knapt endrer seg. Undersøk disse sakene i spredningsplottet.

## Kart {#map}

Velg **Kart** og kall det *Innmeldte farer*. Velg **Registrert på** for rapporteringsdato eller **Hendelse på** for når hendelsen fant sted. Velg periode og legg eventuelt til et tekstfilter. Lagre og åpne en markør for å se detaljer.

![Kartinnstillinger med datofelt, periode og Legg til filter](locations.png "En forsinket melding kan havne i ulike perioder avhengig av datofelt.")

Det lagrede kartet bruker dato- og tekstkriterier. Kartet viser opptil 150 gyldige posisjoner. En sak uten gyldige koordinater kan ikke vises. Avgrens perioden hvis du leter etter én bestemt hendelse.
