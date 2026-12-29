---
title: "Start brukersøket i riktig avdeling"
linkTitle: "Brukersøk"
description: "Sammenlign lokalt søk med søk i hele virksomheten, og finn ut hvorfor en kollega kan mangle i listen."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Generelle innstillinger","Brukersøk","Avdelinger","Brukergrupper"]
preview_image: "wide.png"
weight: 4
group: 1
---

## Velg hvor søket skal starte {#setting}

Gå til **Generell → Brukersøk**, still inn **Søk i alle avdelinger som standard** og velg **Lagre endringer**. Valget bestemmer startavdelingen i brukervalg som støtter innstillingen, blant annet når du velger navngitte gruppemedlemmer. La bryteren være av for å beholde det vanlige utgangspunktet i hvert brukervalg.

![Søk i alle avdelinger som standard er slått på under Brukersøk](scope.png "Et team på tvers av avdelinger kan starte på øverste nivå og avgrense søket ved behov.")

| Situasjon | Hvor søket starter |
| --- | --- |
| Av | Det vanlige utgangspunktet for brukervalget, ofte gjeldende avdeling med underavdelinger. |
| På, uten avdelingsbegrensning | Øverste avdeling i virksomheten med alle underavdelinger. |
| På, med krav om en bestemt gren | Innenfor den grenen. Begrensningen i brukervalget gjelder fortsatt. |

Et bredere søk gir ingen nye tillatelser. Personene du har valgt, gruppemedlemskap og avdelingen i hovedmenyen forblir uendret. Enkelte brukervalg har egne søkeregler eller husker et tidligere valg.

## Sammenlign samme brukervalg {#example}

Alex og Sam ved *Nord skole* er allerede med i *HMS-gruppen*. Du vil finne Kim ved en annen skole. Hvis du har ansvar for brukergrupper, åpner du [Grupper → HMS-gruppen → Velg brukere](../../user-groups/create/#people).

### Lokalt søk {#local}

1. Stå i *Nord skole*, åpne en gruppe av typen **Spesifikke brukere** og trykk på **Velg brukere**. Se på **Avdeling** og **Synlighet** før du skriver inn et navn.
2. Når søket starter lokalt, viser listen under **Alle brukere** de to personene ved Nord skole. Listen viser bare dem som passer til filteret.

![Brukervalg med Nord skole som avdeling og Alex og Sam valgt og vist i listen](local.png "Feltet Avdeling forklarer hvorfor kollegaen ved en annen skole mangler.")

### Søk på tvers av avdelinger {#wide}

1. Åpne brukervalget på nytt etter at søk i alle avdelinger er lagret som standard. I eksempelet er avdelingen nå *Demokommune*. Kim vises også i resultatet. **Valgte brukere** inneholder fortsatt bare Alex og Sam.
2. Avgrens søket ved å endre **Avdeling** og **Synlighet** i panelet. Lukk det uten å bekrefte hvis du bare tester. Endrer du filteret her, beholder andre brukere sitt utgangspunkt.

![Samme brukervalg med Demokommune som avdeling, Kim i resultatet og fortsatt to valgte brukere](wide.png "Du kan nå velge Kim. Et treff i søket gir ikke medlemskap i gruppen.")

## En person mangler fortsatt {#missing}

Tøm søkefeltet, åpne brukervalget på nytt og sjekk avdelingen og om underavdelinger er med. Et valg av saksbehandler kan også kreve en bestemt rolle. Sjekk at personen har [aktiv konto og riktig avdelingstilknytning](../../users/access/). Hvis oppgaven begrenser valget til én gren, kan ikke denne standardinnstillingen utvide utvalget.
