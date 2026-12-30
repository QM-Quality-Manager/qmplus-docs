---
title: "Gi ledere og ansatte tilgang til leselister"
linkTitle: "Tilgang og tillatelser"
description: "Velg tillatelser for lesing, bekreftelse, administrasjon, publisering, rapportering og oppfølging i riktig avdeling."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Leselister", "Brukertyper", "Tillatelser", "Avdelinger"]
search_terms: ["Tilgang til leselister", "11100", "11101", "11102"]
preview_image: "permissions.png"
audience: "admin"
weight: 2
group: 0
---

**QM+ må aktivere Leselister for virksomheten.** Hvis modulen mangler, [sjekk aktivering](../../permissions/assign/#modules) før du endrer brukertypene. Velg tillatelser etter arbeidsoppgavene til hver person.

## Finn de åtte valgene i listen {#roles}

Åpne [brukertypen](../../user-types/permissions/) eller [en enkelt bruker](../../users/access/#direct) og velg **Konfigurer tillatelser → System**. Søk etter *1110*. Kontroller hele navnet og ID-en for hvert treff.

![Søk etter 1110 med gruppen Leselister valgt under systemtillatelser](permissions.png "Kryss av for aktuelle tillatelser, lagre utvalget og lagre deretter brukeren eller brukertypen.")

| Oppgave | Tillatelse |
| --- | --- |
| Åpne Leselister under [Admin (14)](../../../references/permissions/#role-14) | [11100 · Tilgang til administrasjon av leselister](../../../references/permissions/#role-11100) |
| Se egne tildelinger | [11101 · Se egne leseoppgaver](../../../references/permissions/#role-11101) |
| Bekrefte et dokument etter lesing | [11102 · Bekreft egen lesing](../../../references/permissions/#role-11102) |
| Lage og redigere utkast | [11103 · Administrer leselister og seksjoner](../../../references/permissions/#role-11103) |
| Gjøre listen tilgjengelig for leserne | [11104 · Publiser leselister](../../../references/permissions/#role-11104) |
| Følge fremdriften og åpne persondetaljer | [11105 · Se lesestatus](../../../references/permissions/#role-11105) |
| Laste ned en rapport | [11106 · Eksporter lesebekreftelser](../../../references/permissions/#role-11106) |
| Følge opp med e-post | [11107 · Send lesepåminnelser](../../../references/permissions/#role-11107) |

## Prøv to brukertyper {#test}

**Ansatt** åpner [Min lesing](https://qmplus.app/module/my-reading) med egen konto. For å gå via dashbordet trenger den ansatte [Dashbord (123)](../../../references/permissions/#role-123). Kontroller en kjent tildeling og sjekk at dokumentet åpnes.

**11101 og 11102 vises i listen over tillatelser.** I denne versjonen følger personlig lesing den innloggede brukeren. Du kan ikke styre tilgangen til egne tildelinger eller bekreftelser ved å fjerne disse to valgene. Tilgang til dokumentet gjelder fortsatt. Den ansatte må bekrefte selv, uten at noen opptrer på vegne av vedkommende.

**Leder** bruker 14, 11100, 11103, 11104 og 11105 i [skoleeksemplet](../build-list/). Legg til 11107 for planlagt eller manuell e-postoppfølging. CSV-eksport krever 11105 og 11106.

Tillatelsene 11103–11107 gjelder aktiv avdeling og underavdelingene. Det trengs ingen egen avdelingstildeling for disse tillatelsene. Sjekk [aktiv brukertype og avdeling](../../users/access/#assign) hvis lederen kan åpne listen, men mangler en handling.
