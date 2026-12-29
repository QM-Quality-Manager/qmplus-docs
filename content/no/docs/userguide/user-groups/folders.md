---
title: "Gi en gruppe tilgang til en dokumentmappe"
linkTitle: "Angi mappetilgang"
description: "Velg tillatte grupper på en ny eller eksisterende mappe, undersøk grå valg og bekreft virkningen for dokumentene."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Brukergrupper","Dokumentmapper","Medlemskap"]
preview_image: "folder.png"
weight: 4
group: 1
---

## Velg mappe {#choose}

Åpne **Administrator → Dokumenter → [Dokumentbehandler](https://qmplus.app/module/admin/documents-hub/documents)**. Sjekk [dokumentadministrasjon (7)](../../../references/permissions/#role-7) hvis du ikke kommer inn.

- **Eksisterende mappe** — velg mappen i treet. Kontroller stien og velg **Konfigurere** for å åpne **Mappekonfigurasjon**. Hvis du står øverst i treet, velger du selve mappen først.
- **Ny mappe** — velg ønsket overordnet mappe og deretter **Ny mappe**. Skriv *HMS-rutiner* og legg inn navnet på hvert aktive språk. Kontroller foreslått avdeling og synlighet for mappen.

![Verktøylinjen i Dokumentbehandler med Ny mappe, Konfigurere og valgt mappesti](manager.png "Velg mappen før du åpner Konfigurere. Sjekk både navnet og den overordnede mappen.")

## Angi begrensningen {#apply}

1. Finn **Gruppebegrensninger → Tillatte brukergrupper (minst én)**. Velg *HMS-gruppen*.
2. Behold bare denne gruppen hvis det er den som skal oppfylle mappekravet. Legger du også til *HMS-koordinatorer* her, holder det å tilhøre én av gruppene. Se [overordnet mappe og undermappe](../access/#levels) hvis begge skal kreves.
3. Se over eventuelle **Arvede krav** og velg **Lagre**.
4. Kontroller gruppene i **Begrense tilgangen til dokumentene?**. Velg **Bruk begrensninger** for å lagre eller **Avbryt** for å gå tilbake. Åpne mappen igjen og kontroller tilgangen med en tiltenkt leser.

![HMS-gruppen valgt under Gruppebegrensninger i panelet for ny mappe](folder.png "Mappens avdelingssynlighet og gruppekravet er to separate innstillinger.")

![Bekreftelse med HMS-gruppen og virkningen for andre dokumentplasseringer](confirm.png "Tenk gjennom hvilke dokumenter som ligger i mappen og undermappene før du bekrefter.")

## Hvorfor er en gruppe grå? {#change}

Den som endrer mappen, trenger tilgang til mappeinnstillingene. I tillegg gjelder reglene nedenfor uavhengig av tillatelsen til å redigere selve gruppen.

| Gruppe | Hvem kan endre tildelingen på mappen? |
| --- | --- |
| Uten navngitte administratorer | Et medlem kan legge til eller fjerne gruppen. En systemadministrator kan endre alle gruppetildelinger. |
| Med administratorer | Du må vanligvis administrere **alle beskyttede grupper i både det lagrede og det foreslåtte utvalget**. Det gjelder også grupper du vil beholde eller fjerne. Systemadministratorer og QMPlus-superadministratorer overstyrer dette administratorkravet. |

![Liste over aktive grupper der Brannvernansvarlige ikke kan velges](allowed.png "En gruppe kan være synlig selv om du ikke kan tildele den. Sjekk medlemskap eller administratorlisten.")

Hvis *HMS-koordinatorer* allerede er valgt på mappen og er beskyttet, er det ikke nok å være medlem av *HMS-gruppen* for å legge den til. Be en person som administrerer den beskyttede gruppen og kan tildele den nye gruppen, om hjelp.

## Fjern et krav {#remove}

Åpne **Konfigurere**, fjern den aktuelle gruppen med **×** og lagre. Fjerner du én av flere tillatte grupper, kan færre få tilgang. Fjerner du den siste, kan flere få tilgang. Les bekreftelsen og velg **Fjern begrensning** hvis det er ønsket resultat. Krav fra overordnede mapper, andre dokumentplasseringer og dokumenttilganger gjelder fortsatt.
