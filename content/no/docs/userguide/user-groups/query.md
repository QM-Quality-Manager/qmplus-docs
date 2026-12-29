---
title: "Lag en gruppe med filtre"
linkTitle: "Grupper med spørring"
description: "Kombiner avdelinger, brukertyper og tillatelser. Undersøk hvem som oppfyller kriteriene og kontroller endringer i filtrene."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Brukergrupper","Brukertyper","Medlemskap"]
preview_image: "query.png"
weight: 2
group: 0
---

## Opprett HMS-koordinatorer {#filters}

Åpne [Grupper](https://qmplus.app/module/admin/user/groups), velg **Ny** og skriv *HMS-koordinatorer*. Angi hvor gruppen skal være tilgjengelig under synlighet. Endre **Type** til **Spørring**.

1. Velg **Legg til filter → Avdelinger** og velg *Demokommune*. Dette er et vilkår for medlemskap. Vil du ha med personer fra andre avdelinger, legger du til de aktuelle avdelingene i filteret.
2. Velg **Legg til filter → Brukertyper**. Åpne velgeren og velg *HMS-koordinator*.
3. Trenger du en bestemt rolle, velger du **Legg til filter → Tillatelser** og finner rollen. Utelat dette filteret i eksempelet. Filteret sjekker eksisterende tildelinger og gir ingen ny tillatelse.
4. Velg **Ny**, åpne gruppen igjen og kontroller **Filtre**. Bruk **Oppdater** på en eksisterende gruppe.

![Filtermenyen med Avdelinger, Brukertyper og Tillatelser](add-filter.png "Legg til filter viser kriteriene du ennå ikke har brukt.")

## Finn ut hvem som er med {#match}

For **mappetilgang og forhåndsvisning av gruppen** må både kontoen og gruppen være aktive. En spørring trenger minst ett utfylt kriterium. Innenfor ett filter holder det at én verdi passer. Mellom ulike filtre må personen oppfylle alle utfylte vilkår.

| Lagrede filtre | Hvem er med? |
| --- | --- |
| Avdelinger = Nord skole, Sør skole | Personer med tilknytning til minst én av skolene. |
| Legg til Brukertyper = HMS-koordinator | Personer med tilknytning til en av skolene som også har brukertypen HMS-koordinator. |
| Legg også til Tillatelser = HMS-gjennomgang | Personer som i tillegg har rollen direkte eller gjennom en aktiv brukertype. |

QM+ undersøker aktive tilknytninger på hele kontoen. Avdelingen og brukertypen kan komme fra ulike tilknytninger. En som jobber ved Nord skole og er HMS-koordinator ved Sør skole, kan derfor oppfylle et filter for Nord skole og brukertypen HMS-koordinator. Sjekk en konto med flere avdelinger hvis dette har betydning.

![Spørringen HMS-koordinatorer med Demokommune og HMS-koordinator valgt](query.png "Synlighet styrer hvor gruppen er tilgjengelig. Avdelinger under Filtre er med på å avgjøre hvem som er medlem.")

## Kontroller en endring {#verify}

Åpne raden på nytt når du har endret eller fjernet et filter. I gjeldende versjon kan en tidligere verdi bli liggende når du fjerner siste verdi i et filter. Hvis det gamle kriteriet fortsatt vises, kan du bruke en gruppe med de ønskede filtrene og sjekke berørte mapper før du bytter gruppe.

For å se navn kan du bruke [Forhåndsvisning i en høring eller revisjon](../reviews/#preview). Avbryt hvis du bare skal kontrollere. Les først [hvordan deltakere velges](../reviews/#recipients) hvis du trenger en helt presis deltakerliste.
