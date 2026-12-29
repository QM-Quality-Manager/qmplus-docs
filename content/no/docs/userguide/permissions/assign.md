---
title: "Tildel systemtillatelser til en bruker eller brukertype"
linkTitle: "Tildel systemtillatelser"
description: "Velg hvem som skal få rollen, lagre tildelingen på riktig sted og finn ut hvorfor en tillatelse mangler."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Tillatelser", "Systemtillatelser", "Brukere", "Brukertyper", "MCP"]
preview_image: "picker.png"
weight: 3
group: 1
---

Du bruker samme rollevalg for brukere og brukertyper. I [oversikten over systemtillatelser](../../../references/permissions/) finner du rollenavn, ID og eventuelle krav til moduler og funksjoner.

## Be QM+ om å aktivere en modul {#modules}

**Vi i QM+ må aktivere enkelte moduler for virksomheten din før dere kan bruke dem.** Når du tildeler en rolle, bestemmer du hvem som får tilgang. Selve modulen blir ikke aktivert av tildelingen.

Hvis rollen mangler eller modulen ikke er tilgjengelig, se etter **Funksjon** eller **Modul** i oversikten. Kontakt oss i QM+ for å sjekke om modulen er aktiv, eller be oss aktivere den. Oppgi navnet på virksomheten, modulen eller funksjonen og ID-en til tillatelsen. Hvis to funksjoner er oppført, ta med begge.

Når modulen er aktiv, åpner du rollevalget på nytt og sjekker at riktig bruker eller brukertype har rollen.

## Velg hvor du skal tildele rollen {#where}

| Hvem trenger tilgang? | Hvor finner du **Konfigurer tillatelser**? |
| --- | --- |
| Bare Alex | [Brukere](https://qmplus.app/module/admin/user-management/users) → profilen til Alex → **Typer & tillatelser** → **Tillatelser** |
| Alle som bruker *Rapportleser* | [Brukertyper](https://qmplus.app/module/admin/user-management/usertypes) → *Rapportleser* → **Oversikt** → **Tillatelser** |

En brukertype kan være tildelt i flere avdelinger. Sjekk [Sams avdeling og brukertype](../../users/access/#assign) før du endrer felles innstillinger for rapportleserne. Endring av systemroller på en brukertype krever [Systemadministrator](../../../references/permissions/#role-9).

## Velg og lagre {#select}

1. Velg **Konfigurer tillatelser** og deretter **System**. Bruk **Tilpasset** for [roller virksomheten har opprettet](../custom/).
2. Skriv en del av navnet eller ID-nummeret i **Søk etter roller**. Velg en gruppe med treff. Tallet ved gruppen viser hvor mange roller som er valgt i gruppen.
3. Les beskrivelsen og velg **Detaljer** der det er tilgjengelig. Skal du gi tilgang, sjekk at rollen ikke er merket **Fjerner tilgang**. Velger du for eksempel [ID 10800](../../../references/permissions/#role-10800), skjules administratoroversikten.
4. Merk rollen eller fjern avmerkingen. Valgene beholdes når du tømmer søket. Sjekk totalt antall valgte roller på tvers av gruppene og velg **Lagre** i vinduet.
5. I brukerprofilen sjekker du eventuelle avdelingsvalg ved de tildelte rollene. For eksempel styrer [ID 50](../../../references/permissions/#role-50) mottak av meldinger uten saksbehandler. Lagre selve profilen eller brukertypen.

## Eksempel — koble til en MCP-klient {#mcp}

Alex trenger en KI-klient for å arbeide med data i QM+. Slå opp [Har tilgang til å bruke MCP-tjenester, ID 1904](../../../references/permissions/#role-1904). Hvis MCP er utilgjengelig, be oss i QM+ sjekke **MCP** for virksomheten og oppgi **ID 1904**. Hvis bare Alex trenger rollen, tildeler du den i profilen til Alex. Tillatelsen til å administrere API-tokener (ID 171) har et annet formål.

![Rollevalget med ett treff for ID 1904 i gruppen AI-funksjoner](picker.png "Søk på 1904 for å finne MCP-rollen. Sjekk gruppen og antall valgte roller før du lagrer.")

Følg [Koble til en MCP-klient](../../tokens-workspace/connect/#koble-til-en-mcp-klient) for å sette opp klienten. Kontroller hvilken konto, avdeling og brukertype tokenet er knyttet til. Klienten kan bare bruke data og handlinger som kontoen har tilgang til.

## Kontroller resultatet {#verify}

- Åpne den endrede profilen eller brukertypen på nytt. Sammenlign **Direkte tildeling** og **Via brukertype** i [Rolletilknytninger](../associations/). Fjerner du en rolle ett sted, kan den fortsatt være tildelt et annet sted.
- Mangler rollen, tøm søket, velg **System** og [sjekk om modulen er aktiv](#modules). Reserverte roller står i oversikten slik at du kan kjenne dem igjen.
- Hvis menyen vises, men handlingen mangler, sjekk selve handlingen. For eksempel krever [innsyn i alle tiltak](../../../references/permissions/#role-10904), [behandling](../../../references/permissions/#role-160) og [lukking](../../../references/permissions/#role-10907) ulike roller. Sjekk også [saksfiltrene](../../user-types/filters/#cases) for aktiv brukertype.
