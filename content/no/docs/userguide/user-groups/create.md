---
title: "Opprett en gruppe med navngitte medlemmer"
linkTitle: "Spesifikke brukere"
description: "Finn en eksisterende gruppe eller opprett HMS-gruppen. Velg avdeling og medlemmer og kontroller det som ble lagret."
date: 2026-12-29
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
tags: ["Brukergrupper","Brukere","Medlemskap"]
preview_image: "new.png"
weight: 1
group: 0
---

## Finn riktig gruppe {#find}

Åpne [Grupper](https://qmplus.app/module/admin/user/groups). Den vanlige tillatelsen er [Administrer brukergrupper (11200)](../../../references/permissions/#role-11200). Tilgang til å administrere brukerkontoer gir ikke i seg selv tilgang til gruppeadministrasjon. Systemadministratorer og QMPlus-superadministratorer kan ha tilgang via direktelenken selv om fanen **Grupper** mangler under Brukere og avdelinger.

![Grupper er valgt rett under Oversikt i menyen Administrator](group-menu.png "Åpne Grupper fra menyen Administrator hvis du ikke finner fanen under Brukere og avdelinger.")

1. Velg **Alle** for å finne også inaktive grupper. Søk etter *HMS-gruppen*. Bruk filteret ved søkefeltet for å justere hvilke avdelinger du søker i.
2. Sammenlign **Avdeling**, **Type** og **Filter/Brukere**. For en fast gruppe ser du navn. For en spørring ser du kriteriene. En hengelås viser at gruppen har [gruppeadministratorer](../administrators/).
3. Åpne en eksisterende rad for å endre den. Velg **Ny** for å opprette en gruppe.

![Grupper i Brukere og avdelinger med navngitte brukere og filtergrupper](list.png "Hvis menyen viser fanen Grupper, åpner den denne listen. Sammenlign gruppetype og medlemmer før du velger en rad.")

## Gi gruppen navn og velg synlighet {#visibility}

Skriv *HMS-gruppen* under **Navn**. Beskriv formålet, for eksempel *Gjennomgå lokale HMS-rutiner.* Bruk språkflaggene hvis du vil legge inn *Safety team* og en engelsk beskrivelse.

Under **Synlighet** velger du avdelingen som eier gruppen. Bruk ikonet ved siden av for å gjøre gruppen tilgjengelig bare der eller også i underavdelingene. Valget påvirker hvor gruppen kan finnes. Personene i avdelingene blir ikke automatisk medlemmer.

![Ny gruppe med navn, beskrivelse, synlighet og Spesifikke brukere](new.png "Velg navn og beskrivelse som dokumentansvarlig kjenner igjen ved valg av deltakere.")

## Legg til medlemmer {#people}

1. Behold **Type → Spesifikke brukere**. Trykk på **Velg brukere** under typen.
2. Sjekk avdeling og synlighet i panelet. Søk etter *Alex Example* og *Sam Example*. Velg begge og se over **Valgte brukere** øverst.
3. Bekreft utvalget nederst i panelet. Fjern feil navn med **×**.
4. Vurder om du vil [velge administratorer](../administrators/). Velg **Ny** i gruppevinduet. Åpne raden på nytt og sjekk navnene. På en eksisterende gruppe avslutter du med **Oppdater**.

![Brukervelger med Alex og Sam valgt og Kim uten avkryssing](select.png "Antallet valgte brukere hjelper deg å sjekke utvalget før du går tilbake til gruppen.")

Hvorfor åpnes listen på øverste nivå i virksomheten? Sjekk [standardvalget for brukersøk](../../general-preferences/search/#example).

Hvis medlemskapet skal følge endringer i tildelinger, kan du [opprette en gruppe med spørring](../query/). For å bruke den faste gruppen nå kan du [velge den i en dokumentmappe](../folders/).
