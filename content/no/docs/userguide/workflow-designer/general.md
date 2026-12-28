---
title: "Velg start, slutt og regler for behandling"
linkTitle: "Generelle innstillinger"
description: "Bruk Generelt til å styre hva som skjer ved registrering, deling og lukking av saken."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Saksbehandling", "Tidlig saksbehandling", "Saksdeling"]
preview_image: lifecycle.png
weight: 4
group: 0
---

## Velg start og slutt

Åpne **Generelt → Sakslivssyklus**. Velg *Ny* i **Starte saksstatus** og *Lukket* i **Lukk saksstatus**. Hvis arbeidet kan ende både med *Lukket* og *Avvist*, bør du kontrollere hvilken av dem som er valgt som sluttstatus.

![Sakslivssyklus med Ny og Lukket og avslått tidlig saksbehandling](lifecycle.png "Her blir saken stående i Ny til noen velger en overgang.")

Når **Gjenåpne saksstatus** vises, gjelder den automatisk gjenåpning ved endring av data. For å la saksbehandleren gjenåpne manuelt, [opprett en overgang](../transitions/#reopen).

## La behandlingen starte automatisk

Hvis dere bruker regler som fordeler saker ved registrering, aktiver **Tidlig saksbehandling**. Velg om saken skal beholde startstatusen eller følge en bestemt **Automatisk overgang (valgfritt)**.

Bare overganger fra startstatusen vises i listen. Bytter du startstatus, må du velge den automatiske overgangen på nytt. Uten tidlig saksbehandling utløses heller ikke reglene for tidlig behandling.

**Bruk brukertype for nærmeste saksbehandler** gjelder når systemet velger nærmeste saksbehandler. Den valgte brukertypen må ha en av mottakerrollene som er angitt i feltet. Hvis listen er tom, sjekk rollene på brukertypene.

## Bestem hva som kan deles

![Saksdeling med tilgjengelige komponenter, forhåndsvalg og standardtilgang](sharing.png "En komponent kan være tilgjengelig uten å være valgt på forhånd.")

1. Under **Saksdeling** velger du hvilke deler av saken som er **Tilgjengelig** for deling.
2. Kryss av under **Forhåndsvalgt** for det som normalt skal følge med. Velg **Standardtilgang** der dette kan endres.
3. Velg hva som skal skje med delingene ved lukking eller sletting. Endrede forhåndsvalg for nye mottakere endrer ikke eksisterende delinger.

## Velg hvordan saker kan flyttes

![Overgangsatferd med egne valg for kontroll, tiltak, oppgaver, e-post og saksbehandler](behavior.png "Kontroller hvert valg for seg. Et tiltak og en oppgave kan ha ulike krav ved lukking.")

- **Skru av transisjon sjekking** tillater fri flyt mellom statusene. La bryteren være av hvis dialoger og bestemte overganger skal styre prosessen.
- **Krev at tilknyttede tiltak er lukket** hindrer at meldingen lukkes mens et tiltak står åpent.
- **Krev at oppgaver er ferdige** gjelder uferdige oppgaver. Avbrutte oppgaver hindrer ikke lukking.
- **Tillat overgang når den første oppgaven opprettes** gir et valg om å flytte saken fra startstatus når første oppgave opprettes.
- Kontroller også bryterne for e-post ved overganger og automatisk tildeling av saksbehandler. Begge kan påvirke hva som skjer ved registrering.

## Velg hvordan sakstavlen åpner saken

![Sakstavle med valget Åpne saker fra sakstavlen direkte](board.png "Aktiver direkte åpning hvis brukeren skal gå rett til sakssiden.")

Velg **Lagre endringer** øverst. Åpne arbeidsflyten på nytt og sjekk startstatus, sluttstatus og eventuell automatisk overgang. [Test med en ny melding](../use/).
