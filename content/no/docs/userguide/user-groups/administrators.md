---
title: "Velg hvem som kan administrere gruppen"
linkTitle: "Gruppeadministratorer"
description: "Beskytt gruppen, se hvem som kan gjøre endringer og skill mellom en administrator og en deltaker."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Brukergrupper","Tillatelser","Medlemskap"]
preview_image: "admin.png"
weight: 3
group: 0
---

## Beskytt en gruppe {#protect}

Flere personer kan administrere grupper, men bare Alex og en kollega skal kunne endre *HMS-gruppen*.

1. Åpne gruppen og merk **Denne gruppen har administratorer**. Første gang du slår på beskyttelsen, legger QM+ til den opprinnelige oppretteren som første administrator hvis personen er tilgjengelig. På en ny gruppe er det deg.
2. Under **Gruppeadministratorer** trykker du på **Velg brukere**. Legg til kollegaen og kontroller navnene i den nederste listen. Er den opprinnelige oppretteren utilgjengelig, velger du en administrator selv.
3. Velg **Oppdater** på en eksisterende gruppe eller **Ny** på en ny gruppe. Se etter hengelåsen ved navnet. Låsen viser at gruppen er beskyttet også når du selv kan redigere den.

![Medlemmer over administratorvalget og Alex i den nederste listen](admin.png "Alex og Sam er medlemmer. Bare Alex står under Gruppeadministratorer i dette eksempelet.")

## Hvem kan gjøre hva? {#roles}

| Oppgave | Hva avgjør? |
| --- | --- |
| Endre en gruppe uten administratorer | Tillatelse til å administrere brukergrupper. Oppretteren har ingen enerett til å endre den. |
| Endre, aktivere eller deaktivere en beskyttet gruppe | Personen må vanligvis både ha [Administrer brukergrupper (11200)](../../../references/permissions/#role-11200) og stå i administratorlisten. |
| Oppfylle et gruppekrav på en mappe | Aktive medlemmer og navngitte administratorer i en aktiv gruppe kan oppfylle kravet. Øvrige mappekrav og dokumenttilganger gjelder fortsatt. |
| Delta i en høring eller revisjon via gruppen | Personen må være med i deltakerutvalget. Rollen som gruppeadministrator gir ikke automatisk plass på deltakerlisten. |
| Legge til eller fjerne grupper på en mappe | Mappeinnstillingene har [egne regler for tildeling](../folders/#change). |

Systemadministratorer og QMPlus-superadministratorer kan administrere beskyttede grupper og overstyre gruppekrav på mapper. Kontroller med en person uten disse rollene for å se hvordan tilgangen fungerer for en vanlig leser.

## Overfør ansvaret {#handover}

Legg til neste administrator og sjekk at personen har tillatelse til å administrere grupper. Lagre før du fjerner deg selv hvis du vil kontrollere at den nye administratoren kan åpne gruppen. Behold minst én administrator for å beholde beskyttelsen.

Hvis du fjerner avkryssingen for **Denne gruppen har administratorer** eller fjerner siste administrator, slås beskyttelsen av. Kontroller valget før du lagrer. Det kan påvirke hvem som kan endre gruppen, tildele den til en mappe eller oppfylle et mappekrav som administrator.
