---
title: "Styr utgående e-post og finn manglende påminnelser"
linkTitle: "Utgående e-post"
description: "Skill mellom vanlige varsler og meldinger om innlogging. Sjekk mottakere, varslingsregler og e-postinnstillinger."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Generelle innstillinger","E-post","Varsler","Administrasjon"]
preview_image: "email.png"
weight: 6
group: 1
---

## Sjekk bryteren for hele virksomheten {#switch}

Rull ned til **Platform sender e-post** nederst under **Generell**. Denne bryteren gjelder alle avdelinger i virksomheten du er logget inn i.

![Platform sender e-post med bryteren på](email.png "Når bryteren er på, kan QM+ sende vanlig e-post. Hendelsen, varslingsreglene og mottakeren avgjør hvilke meldinger som sendes.")

- **På** tillater vanlig e-post, for eksempel varsler om forfalte saker og påminnelser om aktiviteter. QM+ trenger fortsatt en hendelse som utløser varsel, en mottaker og en fungerende løsning for utsending.
- **Av** stopper vanlig utsending som styres av denne innstillingen. Gjelder problemet bare én person eller én arbeidsflyt, sjekk de mer spesifikke innstillingene nedenfor før du endrer noe for alle.

**Noen meldinger kan fortsatt komme frem når bryteren er av.** E-post for tilbakestilling av passord og koder for totrinnsinnlogging kan sendes uavhengig av bryteren. At en kode kommer frem, sier derfor lite om en aktivitetspåminnelse kan sendes.

## Endre og kontrollere {#check}

1. Noter hvordan bryteren står. Endre den bare hvis du vil at endringen skal gjelde hele virksomheten.
2. Velg **Lagre endringer**. Åpne Generell på nytt og sjekk hvordan bryteren står.
3. Kontroller neste forventede varsel sammen med en av mottakerne. Noter hendelsen, tidspunktet og hvem som skulle ha fått e-posten. Du kan ikke regne med at tidligere påminnelser blir ettersendt når du slår på e-post igjen.

## Finn årsaken til at e-posten mangler {#missing}

| Hva skjedde? | Hva bør du sjekke? |
| --- | --- |
| Flere avdelinger har sluttet å få vanlige varsler | Sjekk bryteren her og deretter [E-post](https://qmplus.app/module/admin/preferences/email) hvis virksomheten bruker egen server for utgående e-post. |
| Én type varsel mangler | Sjekk [Varslingspolicy](https://qmplus.app/module/admin/preferences/notification-policy), [arbeidsflyten](../../workflow-designer/) og eventuelle [varslingsregler](../../rules-workspace/). |
| Én person mangler en påminnelse | Sjekk e-postadressen på kontoen, [personlige varslingsvalg](../../user_preferences/) og mappen for søppelpost. Gjelder det en aktivitet, [sjekk deltakerlisten](../../activities/participants/#check). |
| En innloggingskode kom frem, men et varsel om en forfalt sak mangler | Sjekk bryteren og hendelsen hver for seg. De to meldingene følger ulike regler. |

Bryteren styrer utgående e-post. Behandling av innkommende e-post og påloggingsopplysninger for en egen e-postserver har egne innstillinger.
