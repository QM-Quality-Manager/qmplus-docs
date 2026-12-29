---
title: "Kontroller, kopier eller fjern et felles dashbord"
linkTitle: "Kontroll og vedlikehold"
description: "Test visningen med riktig brukertype og avdeling. Sjekk hvilket dashbord endringen berører."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Dashbord for brukertyper","Brukertyper","Dashbord"]
preview_image: "actions.png"
weight: 11
group: 2
---

## Kontroller som leser {#check}

1. Deaktiver redigering. Velg riktig avdeling og brukertype og åpne [Dashbord](https://qmplus.app/module/dashboard).
2. Åpne **Velg et dashboard**. Velg *HMS-oppfølging* merket **Brukertype**. Her er det felles dashbordet skrivebeskyttet.
3. Finn en kjent sak. Sammenlign **Mine aktiviteter** med leserens egen uke. En annen koordinator kan få andre treff i samme oppsett.

| Problem | Sjekk først |
| --- | --- |
| Dashbordet mangler | Aktiv brukertype, avdeling, dashbordets synlighet og [menytilgang](../create/#access). |
| Én komponent mangler | Komponentens avdelingssynlighet og om modulen er aktivert. |
| Komponenten er tom | Egne tildelinger, tidsrom, filtre og tilgang til en kjent registrering. |
| Redigeringsknappene mangler | Gå tilbake til **Dashboards** på den lagrede brukertypen. Bruk [private dashbord](../../private-dashboards/) for ditt eget oppsett. |

## Kopier før større endringer {#copy}

Velg riktig dashbordfane på brukertypen. Åpne **… → Duplisere**. QM+ lager en kopi. Velg kopien, aktiver redigering og bruk **Konfigurer** for å endre navn og sjekke avdeling. Lagre, tilpass kopien og sjekk den i menyen. Kopien tilhører samme brukertype.

![Menyen med Duplisere og Slett ved den valgte fanen](actions.png "Menyen gjelder det valgte dashbordet. Sjekk navnet før du velger handling.")

## Fjern riktig element {#delete}

For å fjerne én komponent bruker du papirkurven på komponenten i redigeringsmodus. For å fjerne hele dashbordet velger du fanen og **… → Slett**. Kontroller navnet før du bekrefter. Dette berører alle som bruker dashbordet. Sakene og dokumentene blir liggende.

Handlingsmenyen på brukertypen krever at du har tillatelsene til å opprette, oppdatere og [slette (122)](../../../references/permissions/#role-122) samtidig.
