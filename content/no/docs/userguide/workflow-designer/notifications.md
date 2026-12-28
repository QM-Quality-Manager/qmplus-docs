---
title: "Velg hvem som skal få varsler"
linkTitle: "Varsler og mottakere"
description: "Bestem hvilke hendelser som gir varsel, hvem som skal få det og hvilke kanaler som kan brukes."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Arbeidsflytdesigneren", "Varsler", "Mottakere", "E-post"]
preview_image: recipients.png
weight: 9
group: 2
---

## Varsle når en sak skifter status

Vaktmesteren vil følge med på reparasjonen. Hvis vaktmesteren er følger på saken, kan du inkludere følgere når saken skifter status.

1. Åpne **Varsler → Mottakere**.
2. Slå på **Overgang i saksstatus** hvis hendelsen er avslått. Utvid raden med pilen.
3. Merk **Følgere** og de andre mottakergruppene du trenger. I eksemplet er også **Saksbehandler** og **Saksgodkjenner** valgt.
4. Vurder oppgavehendelsene hver for seg. Et varsel om en ny oppgave trenger ikke ha samme mottakere som et varsel om en fullført oppgave.
5. Velg **Lagre endringer** øverst.

![Overgang i saksstatus er aktivert med tre mottakergrupper](recipients.png "Én av fem hendelser er aktivert. Oppgavehendelsene er fortsatt avslått.")

QM+ finner personene ut fra saken når hendelsen skjer. En person i flere valgte grupper telles bare én gang. Hvis ingen følger saken, får ingen varsel gjennom gruppen **Følgere**. Dokumentarbeidsflyter har også mottakere som dokumenteiere og dokumentredigerere.

## Kontroller kanalene

Under **Varsler → Policy** finner du hendelsen, for eksempel *Sak byttet status*. Sjekk **I app** og **E-post** hver for seg.

![Varslingspolicy med separate kanalvalg for hver hendelse](policy.png "Du kan følge organisasjonens innstilling for én kanal og endre den andre.")

| Valg | Betydning |
| --- | --- |
| Arv tenantpolicy | Bruk organisasjonens innstilling for hendelsen og kanalen |
| Standard på | Kanalen er på som utgangspunkt |
| Standard av | Kanalen er av som utgangspunkt |
| Deaktivert | Kanalen brukes ikke for hendelsen |

Et låst valg styres av organisasjonens policy. Enkelte hendelser støtter bare noen kanaler. Velg **Arv tenantpolicy** og lagre hvis du vil fjerne en lokal overstyring.

## Når e-post uteblir

Sjekk først hendelsen og mottakergruppen. Kontroller deretter personens rolle i akkurat denne saken, kanalvalget og mottakerens egne varselinnstillinger. Se også etter **Ikke send e-post ved saksoverganger** under **Generelt**.

Varsel om en statusendring og påminnelse om en utløpt frist har ulike innstillinger. [Se hvordan du setter opp påminnelser](../case-settings/).
