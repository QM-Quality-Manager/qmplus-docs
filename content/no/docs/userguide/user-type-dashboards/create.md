---
title: "Opprett et felles dashbord"
linkTitle: "Opprett et dashbord"
description: "Åpne en lagret brukertype, gi dashbordet et navn og velg hvilke avdelinger som skal se det."
date: 2026-12-29
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
tags: ["Dashbord for brukertyper","Avdelinger","Dashbord"]
preview_image: "new.png"
weight: 1
group: 0
---

## Åpne riktig brukertype {#type}

1. Gå til **Administrator → Brukere og avdelinger → [Administrer brukertyper](https://qmplus.app/module/admin/user-management/usertypes)**.
2. Åpne *HMS-koordinator* eller brukertypen dere bruker. Hvis du [oppretter en brukertype](../../user-types/create/), må du først lagre og åpne den igjen.
3. Velg **Dashboards**. Se på navnene over rutenettet. Finnes dashbordet allerede, kan du velge fanen og [endre oppsettet](../layout/).

![Redigering av brukertype med det felles dashbordet HMS-oppfølging](start.png "Fanen Dashbord tilhører valgt brukertype. Bruk plusstegnet ved siden av dashbordnavnet.")

## Gi dashbordet et navn {#name}

Står det **Ingen dashbord**, velger du **+** over det tomme området. Den samme knappen legger til et nytt dashbord når det allerede finnes faner.

![Tomt dashbordområde med plussknapp øverst til venstre og Aktiver redigering til høyre](empty.png "Velg + øverst til venstre. Du kan gi dashbordet et navn før du legger til komponenter.")

Skriv *HMS-oppfølging* i feltet **Dashbordnavn** i vinduet **Nytt dashbord**. Her angir du ett navn på gjeldende språk. Velg **Ny** én gang. QM+ lagrer straks et dashbord med to kolonner. Nå kan du konfigurere det uavhengig av brukertypen.

![Nytt dashbord med navnet HMS-oppfølging](new.png "Velg et navn som er lett å kjenne igjen i dashbordmenyen.")

## Velg avdeling {#visibility}

Velg den nye fanen og deretter **Aktiver redigering → Konfigurer**. Kontroller **Navn** og **Avdeling og synlighet**. Velg avdeling og bruk ikonet ved siden av for å angi synlighet. Velg bare avdelingen hvis dere skal prøve ut oppsettet lokalt. Ta med underavdelinger hvis koordinatorene der også skal bruke dashbordet.

Velg gradientfarger eller solide farger med høy kontrast for tittellinjene. Slå på **Åpne dokumenter i forhåndsvisningsmodal** hvis leseren skal kunne lukke et dokument og komme tilbake til samme visning. Velg **Lagre Endringer**.

![Konfigurer med avdeling, tittelfarger og forhåndsvisning av dokumenter](configure.png "Avdelingen styrer hvor dashbordet vises. Hver komponent tar hensyn til leserens tilgang.")

## Hvis du mangler knapper {#access}

Sjekk [Administrator (14)](../../../references/permissions/#role-14) og [Brukertyper (3)](../../../references/permissions/#role-3) for tilgang til menyene. [Opprette (120)](../../../references/permissions/#role-120) og [Oppdatere (121)](../../../references/permissions/#role-121) gjelder ulike handlinger. Leseren trenger [Dashbord (123)](../../../references/permissions/#role-123) for å åpne dashbordmenyen.
