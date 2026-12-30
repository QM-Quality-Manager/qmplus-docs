---
title: "Opprett en brukertype for dokumentredaktører"
linkTitle: "Brukertypen Dokumentredaktør"
description: "Gi redaktører tilgang til å administrere mapper og redigere dokumenter. Tildel en redaktør, kontroller arbeidskopien og avklar hvem som publiserer."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Brukertyper", "Dokumentredaktør", "Tillatelser", "Dokumentbehandler", "Dokumentbibliotek", "Arbeidsflyt"]
search_terms: ["dokumentadministrasjon", "redigere dokumenter", "mappetilgang", "dokumenttilgang", "publisere", "tildele redaktør"]
preview_image: "editor-permissions.png"
audience: "admin"
tutorial: true
weight: 4
group: 2
---

Alex vedlikeholder mappen *HMS-prosedyrer* og oppdaterer *Trappekontroll*. En annen person står for publiseringen. Gi Alex tilgang til å administrere mapper, redigere en arbeidskopi og følge dokumentet gjennom arbeidsflyten. Knytt deretter Alex til denne prosedyren slik at den vises på [redaktørens dashbord](../../user-type-dashboards/document-editor/).

## Opprett brukertypen {#create}

1. Gå til **Administrator → Brukere og avdelinger → [Brukertyper](https://qmplus.app/module/admin/user-management/usertypes)**. Velg **Alle** og søk etter *Dokumentredaktør*. Finner du et treff, sjekker du avdelingen og hvem som bruker typen før du endrer felles tillatelser.
2. Velg **Ny** for å opprette en brukertype. Under **Oversikt** skriver du *Dokumentredaktør* i **Navn** og *Vedlikeholder mapper og redigerer prosedyrer* i **Beskrivelse**. Bruk språkflagget for å legge inn *Document editor* på engelsk ved behov.
3. Velg **Avdeling** der brukertypen skal være tilgjengelig. Behold **Dashbord** som **Standard startside**. Du lager det felles dashbordet etter at du har lagret brukertypen.

![Ny brukertype med navnet Dokumentredaktør, beskrivelse, avdeling og standard startside](document-editor-type.png "Startsiden åpner dashbordseksjonen. Tillatelsene nedenfor gir Alex tilgang til den.")

## Velg sju systemtillatelser {#permissions}

Under **Oversikt → Konfigurer tillatelser → System** søker du etter ett navn eller én ID om gangen. Les hele navnet før du krysser av. Søk på *7* kan også gi treff på lengre ID-er. Tøm søkefeltet mellom valgene.

| Velg i dette eksemplet | Hva Alex bruker tillatelsen til |
| --- | --- |
| [Admin (14)](../../../references/permissions/#role-14) | Åpne administrasjonsmenyen. Hvert område har sin egen tilgangskontroll. |
| [Aksess Administrere dokumenter (7)](../../../references/permissions/#role-7) | Åpne Dokumentbehandler for å arbeide med mapper og dokumenter. |
| [Dokumenter (12)](../../../references/permissions/#role-12) | Åpne dokumentseksjonen som leser. |
| [Tilgang til dokumentbibliotek (10600)](../../../references/permissions/#role-10600) | Bla i mapper og prosesser i biblioteket sammen med Dokumenter (12). |
| [Tilgang til Dokumentarkiv (234)](../../../references/permissions/#role-234) | Finne en eksisterende dokumentsak i arkivet. |
| [Dokument prosesering (163)](../../../references/permissions/#role-163) | Behandle dokumentet på et trinn som arbeidsflyten gir Alex tilgang til. |
| [Dashbord (123)](../../../references/permissions/#role-123) | Åpne det felles dashbordet som leser. |

Velg **Lagre (7 valgt)** hvis du startet med en tom brukertype. Kontroller navnene på oversikten. Velg deretter **Lagre** øverst for å lagre selve brukertypen. Åpne *Dokumentredaktør* igjen under **Aktiv**.

![De sju valgte systemtillatelsene på oversikten for Dokumentredaktør](editor-permissions.png "Første gang du lagrer, bekrefter du utvalget. Bruk Lagre øverst for å lagre brukertypen.")

**Hvem publiserer?** I eksemplet beholder den som publiserer, tillatelsen [Lukke dokumenter (10908)](../../../references/permissions/#role-10908). Vurder den separat hvis redaktøren også skal avslutte arbeidsflyten og publisere. Sjekk også [personlige tillatelser](../../users/access/#direct) på profilen til Alex. En tillatelse som er gitt direkte, gjelder fortsatt selv om den mangler på brukertypen.

Vi har også utelatt [Se alle dokumenter (62)](../../../references/permissions/#role-62). Mangler bare én mappe, sjekker du først tilgangen til mappen. Når en tillatelse krever en egen modul, må [QM+ aktivere modulen](../../permissions/assign/#modules) for virksomheten.

## Tildel brukertypen og knytt Alex til prosedyren {#assign}

1. Åpne profilen til Alex under [Brukere](https://qmplus.app/module/admin/user-management/users). Velg **Typer & tillatelser → Tilordne typer**. Bruk en tom rad eller velg **Legg til avdeling**. Velg avdelingen og *Dokumentredaktør* på samme rad, behold andre tildelinger og lagre. Åpne profilen igjen og [kontroller tilknytningen](../../users/access/#assign).
2. Bruk en konto som kan redigere testprosedyren. Åpne [Arkiv → Dokumenter](https://qmplus.app/module/case/document) og finn *Trappekontroll*. Velg **Redaktører** på oversikten i dokumentsaken. Legg til Alex, behold de andre redaktørene og lagre valget. Åpne saken på nytt og sjekk navnene.
3. Sjekk hvem som har ansvar for neste revisjon. Behold den som skal utføre revisjonen. I eksemplet har Sam revisjonsansvaret for *Trappekontroll*, mens Alex redigerer dokumentet.

**Brukertypen** gir Alex et sett med tillatelser i en avdeling. **Redaktører** viser hvem som arbeider med dette dokumentet. Dashbordet bruker denne listen til å sette sammen den personlige redigeringskøen.

## Prøv en arbeidskopi som Alex {#test}

Bruk en testprosedyre i en mappe Alex skal administrere. Be Alex velge riktig avdeling og *Dokumentredaktør* som aktiv brukertype.

1. Gå til **Administrator → Dokumenter → [Dokumentbehandler](https://qmplus.app/module/admin/documents-hub/documents)** og velg *HMS-prosedyrer*. Kontroller mappestien og åpne **Konfigurer** for å sjekke mappen. La innstillingene stå uendret. Mangler bare denne mappen, sjekker du overordnet mappe og [tillatte brukergrupper](../../user-groups/folders/#apply).
2. Finn *Trappekontroll* og åpne det eksisterende dokumentet. Endre en overskrift i en redigerbar [arbeidskopi](../../document-lifecycle/author/#check), lagre og åpne samme revisjon på nytt. Er den skrivebeskyttet, sjekker du valgt versjon, mappetilgang og gjeldende trinn i arbeidsflyten.
3. Be en leser åpne den publiserte prosedyren i biblioteket. Leseren skal fortsatt se den forrige overskriften frem til den nye versjonen blir [publisert](../../document-lifecycle/publish/). Avslutt testen før publisering.

Neste steg er å [lage dashbordet for den lagrede brukertypen](../../user-type-dashboards/document-editor/). Bruk *Trappekontroll* til å sjekke den første raden i redigeringskøen til Alex.
