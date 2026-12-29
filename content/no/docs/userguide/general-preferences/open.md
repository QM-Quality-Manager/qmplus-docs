---
title: "Åpne generelle innstillinger og sjekk tilgangen din"
linkTitle: "Tilgang og virkeområde"
description: "Finn fellesinnstillingene, sjekk tillatelsene dine og planlegg hvordan du vil kontrollere resultatet."
date: 2026-12-29
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
tags: ["Generelle innstillinger","Administrasjon","Systemtillatelser"]
preview_image: "overview.png"
weight: 1
group: 0
---

## Finn riktig side {#where}

Åpne **Administrator → Preferanser** og velg **Generell** i den andre kolonnen. Overskriften er **Generelle innstillinger**. [Åpne Generell i QM+](https://qmplus.app/module/admin/preferences/general).

![Preferanser med Generell valgt og virksomhetsopplysninger i midtkolonnen](overview.png "Se etter virksomhetsopplysninger øverst. Rull ned i innstillingene for brukersøk, tidssone og e-post.")

Avhengig av virksomheten og tilgangen din kan du se flere faner, som **Integrasjoner** og **Feillogger**. Bli på **Generell** for å følge denne veiledningen. Du finner [adressen til MCP-serveren under Integrasjoner](../../tokens-workspace/connect/#koble-til-en-mcp-klient).

Innstillingene gjelder virksomheten du er logget inn i. Selv om du velger *Nord skole* i avdelingsmenyen, vil en endring i utgående e-post også gjelde *Sør skole* i samme virksomhet.

![Brukersøk, Standard tidssone og Plattform sender e-post nederst under Generell](defaults.png "Rull ned under Generell for å sjekke disse tre innstillingene. Virksomheten din kan ha andre standardvalg.")

## Hvem kan gjøre endringer? {#access}

| Oppgave | Tillatelse du bør sjekke |
| --- | --- |
| Åpne **Preferanser** fra menyen | [Innstillinger (33)](../../../references/permissions/#role-33) |
| Lagre innstillinger for virksomheten | [Systemadministrator (9)](../../../references/permissions/#role-9) |

Det kan være mulig å redigere feltene på skjermen selv om du mangler tillatelse til å lagre. Hvis du bare har tilgang til menyen, kan du oppgi feltet, dagens verdi og ønsket resultat til systemadministratoren. [Sjekk tillatelsene til en bruker](../../users/access/).

## Planlegg kontrollen før du endrer noe {#plan}

1. Noter dagens verdi og hva du vil oppnå. La hengelåsen ved **Virksomhetsnavn ved innlogging** være lukket hvis du bare skal endre velkomstteksten.
2. Velg hvor du vil sjekke resultatet. Du kan for eksempel åpne innloggingssiden på nytt, åpne et nytt brukervalg eller eksportere et dokument på nytt.
3. Se over eventuelle endringer på andre faner under Preferanser i samme vindu. **Lagre endringer** lagrer fellesinnstillingene samlet. Ulagrede endringer kan bli stående når du bytter fane.

Hvis du ser **Innloggingstittel**, men mangler **Virksomhetsopplysninger**, kan versjonen din mangle støtte for å redigere opplysningene her. Spør kontaktpersonen din i QM+ om denne delen. Innloggingstittelen endrer bare overskriften.
