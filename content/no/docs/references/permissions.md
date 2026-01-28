---
title: "Applikasjonstillatelser"
description: "I denne delen gir vi en oversikt over tillatelser (roller) som finnes på plattformen."
lead: "I denne delen gir vi en oversikt over tillatelser (roller) som finnes på plattformen."
date: 2020-10-06T08:48:57+00:00
lastmod: 2020-10-06T08:48:57+00:00
draft: false
images: []
menu:
  docs:
    parent: "references"
weight: 100
toc: true
---

## Superbruker-tillatelser

| Rolle                     | Id    | Knapp tittel | Beskrivelse                                                                    |
| ------------------------- | ----- | ------------ | ------------------------------------------------------------------------------ |
| MENU_QMPLUS_SUPERADMIN    | `0`   | Superbruker | Super-bruker systemrettigheter for QM+ plattformen (kun internt systembruk)|

## Systemadministrator-tillatelser

| Rolle                       | Id  | Knapp tittel | Beskrivelse                                                                                  |
| --------------------------- | --- | ------------ | -------------------------------------------------------------------------------------------- |
| ACCESS_SYSTEM_ADMINISTRATOR | `9` | Systemadministrator | Kan opprette, oppdatere og slette brukertyper samt tildele brukertyper og roller til brukere|

> `MENU_ADMIN_USERS` gir tilgang til å oppdatere alle brukerinnstillinger bortsett fra innstillinger for brukertyper. For å oppdatere brukertyper og roller, trenger du også rollen `ACCESS_SYSTEM_ADMINISTRATOR`. Dette sikrer at bare utvalgte personer kan endre tilgangsnivået til en bruker.

## Administrator-meny-tillatelser

| Rolle                         | Id    | Knapp tittel | Beskrivelse                                        |
| ----------------------------- | ----- | ------------ | -------------------------------------------------- |
| MENU_ADMIN                    | `14`  | Admin | Tilgang til administratormeny                      |
| MENU_ADMIN_USERS              | `1`   | Aksess Administrer brukere | Tilgang til å administrere brukere                 |
| MENU_ADMIN_USER_TYPES         | `3`   | Aksess Administrer bruker typer | Tilgang til å administrere brukertyper             |
| MENU_ADMIN_DEPARTMENTS        | `2`   | Aksess Administrere avdelinger | Tilgang til å administrere avdelinger              |
| MENU_ADMIN_CATEGORIES         | `4`   | Aksess Administrer kategorier | Tilgang til å administrere kategorier              |
| MENU_ADMIN_FORMS              | `5`   | Aksess Administrer skjemaer | Tilgang til å administrere skjemaer                |
| MENU_ADMIN_RULES              | `6`   | Aksess Administrere regler | Tilgang til å administrere regler                  |
| MENU_ADMIN_DOCUMENTS          | `7`   | Aksess Administrere dokumenter | Tilgang til å administrere dokumenter (kun menyfane) |
| MENU_ADMIN_ROLES              | `8`   | Aksess Administrere Roller | Tilgang til å administrere roller                  |
| MENU_ADMIN_WORKFLOW           | `86`  | Aksess Administrer arbeidsflyter | Tilgang til å administrere arbeidsflyter            |
| MENU_ADMIN_LISTS              | `90`  | Aksess Administrer lister | Tilgang til å administrere lister                  |
| MENU_ADMIN_RISK_MODELS        | `170` | Aksess Administrer Risikomodeller | Tilgang til å administrere risikomodeller          |
| MENU_ADMIN_USER_ACCESS        | `171` | Aksess Administrer API Token | Tilgang til å administrere API-tokens              |
| MENU_ADMIN_ACTIVITIES         | `66`  | Aktivitetsadministrator | Aktivitetsadministrator (opprett/endre/slett aktiviteter i egen organisasjon) |
| MENU_ADMIN_REPORTS            | `91`  | Rapportadministrator | Rapportadministrator (grafikk rapporter)           |
| MENU_ADMIN_TASK_TEMPLATE_MENU | `92`  | Oppgavemaladministrator | Oppgavemallenes administrator                      |
| MENU_ADMIN_LINKS              | `600` | Kan administrere koblinger (QR) | Håndter lenker (QR-koder)                          |
| MENU_ADMIN_TOOLS              | `700` | Tilgang til verktøy | Tilgang til verktøy                                |
| MENU_ADMIN_TAG_CLOUDS         | `3000` | Aksess Administrer Tag Clouds | Administrer merkeordskyer                         |

## Meny- og funksjonstillatelser

| Rolle                    | Id    | Knapp tittel | Beskrivelse                                    |
| ------------------------ | ----- | ------------ | ---------------------------------------------- |
| MENU_DOCUMENTS           | `12`  | Dokumenter | Tilgang til dokumentvisning                    |
| MENU_ACTIVITYPLAN        | `15`  | Aktivitetsplan | Tilgang til aktivitetsplanvisning              |
| MENU_CASES               | `29`  | Saker | Tilgang til saksvisning                        |
| MENU_NAVIGATOR           | `64`  | Navigator | Tilgang til avdelingsnavigator                 |
| MENU_GRAPHS_USER_REPORTS | `70`  | Rapporter | Tilgang til rapporter                          |
| MENU_HOME                | `80`  | Hjem | Tilgang til hjem (kan logge inn)                |
| MENU_SEARCH              | `83`  | Søk | Kan søke (viser søkestolpen)                    |
| MENU_CASE_BOARD          | `110` | Sakstavle | Tilgang til sakstavle                          |
| MENU_CASE_BOARD_SUB_MENUS | `1800` | Tilgang til sakstavle undermenyer | Tilgang til sakstavlens undermenyer            |
| MENU_DASHBOARD           | `123` | Dashbord | Tilgang til instrumentbrett                     |
| MENU_PUBLISHER           | `130` | Meny for publisering | Tilgang til utgivermenyen                       |
| MENU_MARKETPLACE         | `140` | Markedsplass | Tilgang til markedsplass                       |
| MENU_INTEGRATIONS        | `150` | Integrasjoner | Tilgang til integrasjonsmenyer                  |
| MENU_QUESTIONNAIRES      | `190` | Spørreskjemaer | Tilgang til spørreundersøkelsesmenyen           |
| MENU_SETTINGS            | `33`  | Innstillinger | Tilgang til innstillinger/preferansemenyer      |
| MENU_CASE_MESSAGES       | `230` | Saker for Meldinger | Tilgang til meldingssaker                       |
| MENU_CASE_ACTION         | `231` | Saker for Tiltak | Tilgang til handlingssaker                      |
| MENU_CASE_HEARING        | `232` | Saker for Høringer | Tilgang til høringssaker                        |
| MENU_CASE_AUDIT          | `233` | Saker for Revisjoner | Tilgang til revisjonssakser                     |
| MENU_CASE_DOCUMENT       | `234` | Saker for Dokumenter | Tilgang til dokumentsaker                       |
| MENU_REVISIONS           | `237` | Revisjoner | Tilgang til revisjoner                          |
| MENU_STATUS              | `1500` | Status meny | Tilgang til statusmenyen                       |
| MENU_RISK_ANALYSIS       | `1400` | Tilgang til Risikoanalyse | Tilgang til risikoanalyse                       |

## Meldings- og sakstillatelser

| Rolle                            | Id    | Knapp tittel | Beskrivelse                                   |
| -------------------------------- | ----- | ------------ | --------------------------------------------- |
| ACCESS_CONTENT_ADMINISTRATOR     | `19`  | Innholdsadministrator | Innholdsadministrator                         |
| ACCESS_CREATE_MESSAGE            | `53`  | Lage / Endre melding | Kan opprette / redigere meldinger             |
| ACCESS_PROCESS_MESSAGE           | `55`  | Behandle meldinger | Kan behandle meldinger                        |
| ACCESS_SEE_ALL_MESSAGES          | `57`  | Se alle meldinger | Kan se alle meldinger (uavhengig av skjemaroller) |
| ACCESS_EDIT_OTHER_USERS_MESSAGE  | `58`  | Rediger andre brukeres melding | Kan redigere andres meldinger                 |
| ACCESS_MOVE_MESSAGE              | `81`  | Flytt melding | Kan flytte meldinger mellom avdelinger        |
| ACCESS_SEE_OTHER_USERS_CASES     | `88`  | Se andre brukeres saker | Kan se andres saker                           |
| ACCESS_PROCESS_ACTION            | `160` | Aksess tiltaks prosess | Kan behandle handlinger                       |
| DELETE_PROCESS_CASE              | `161` | Slett sak | Kan slette saker                              |
| CLOSE_PROCESS_MESSAGE            | `162` | Lukk melding | Kan lukke meldinger                           |
| ACCESS_PROCESS_DOCUMENT          | `163` | Dokument prosesering | Kan behandle dokumenter                       |
| ACCESS_PROCESS_HEARING           | `164` | Prossesering av høring | Kan behandle høringer                         |
| ACCESS_PROCESS_AUDIT             | `165` | Prossesering av revisjon | Kan behandle revisjoner                       |

## Spørreundersøkelses- og skjematillatelser

| Rolle                                  | Id    | Knapp tittel | Beskrivelse                                      |
| -------------------------------------- | ----- | ------------ | ------------------------------------------------ |
| ACCESS_EDIT_OTHER_USERS_QUESTIONNAIRE  | `59`  | Rediger andre brukeres spørreskjema | Kan redigere andres spørreundersøkelser          |
| ACCESS_CREATE_OTHER_USERS_QUESTIONNAIRE | `60`  | Svar på andre brukeres spørreskjema | Kan svare på andres spørreundersøkelser         |
| ACCESS_HIDDEN_FIELDS                   | `61`  | Tilgang til skjulte felter i meldinger | Kan få tilgang til skjulte felt i skjemainnsendinger |
| QUESTIONNAIRE_DELETE_PERMISSION        | `900` | Kan slette spørreskjemaer | Kan slette spørreundersøkelser                   |
| QUESTIONNAIRE_ADVANCED_LAYOUT          | `901` | Kan lage avanserte spørreskjemaer | Kan opprette avanserte spørreundersøkelser      |
| EXTERNAL_FORMS_CREATE                  | `701` | Tilgang til eksterne skjemaer Opprett | Tilgang til å opprette eksterne skjemaer        |
| EXTERNAL_FORMS_UPDATE                  | `702` | Tilgang til eksterne skjemaer Oppdater | Tilgang til å oppdatere eksterne skjemaer       |
| EXTERNAL_FORMS_DELETE                  | `703` | Tilgang til eksterne skjemaer Slett | Tilgang til å slette eksterne skjemaer          |
| EXTERNAL_FORMS_PUBLISH                 | `704` | Tilgang til eksterne skjemaer Publiser | Tilgang til å publisere eksterne skjemaer       |

## Saksbehandlings- og varselstillatelser

| Rolle                                          | Id    | Knapp tittel | Beskrivelse                              |
| ---------------------------------------------- | ----- | ------------ | ---------------------------------------- |
| BEHAVIOUR_DEFAULT_MESSAGE_RECEIVER             | `50`  | Standard meldingsmottaker | Standard meldingsmottaker for avdeling   |
| BEHAVIOUR_DEFAULT_POSSIBLE_MESSAGE_RECEIVER    | `51`  | Standard mulig meldingsmottaker | Mulig standard meldingsmottaker          |
| BEHAVIOUR_DEFAULT_POSSIBLE_INFORMATION_RECEIVER | `52`  | Standard mulig informasjonsmottaker | Mulig standard informasjonsmottaker      |

## Instrumentbrett-tillatelser

| Rolle                           | Id    | Knapp tittel | Beskrivelse                              |
| ------------------------------- | ----- | ------------ | ---------------------------------------- |
| DASHBOARD_CREATE_PERMISSION     | `120` | Nytt Dashbord | Kan opprette instrumentbrett             |
| DASHBOARD_UPDATE_PERMISSION     | `121` | Oppdater Dashbord | Kan oppdatere instrumentbrett            |
| DASHBOARD_DELETE_PERMISSION     | `122` | Slett Dashbord | Kan slette instrumentbrett               |
| DASHBOARD_ADD_GENERAL_COMPONENT | `124` | Lage Delte dashboard komponenter | Kan opprette instrumentbrett-komponenter |

## Revisjons-instrumentbrett-tillatelser

| Rolle                       | Id    | Knapp tittel | Beskrivelse                        |
| --------------------------- | ----- | ------------ | ---------------------------------- |
| REVISION_DASHBOARD_CREATE   | `1901` | Tilgang til å lage Revisjonsdashbord | Kan opprette revisjonsinstrumentbrett |
| REVISION_DASHBOARD_UPDATE   | `1902` | Tilgang til å oppdatere Revisjonsdashbord | Kan oppdatere revisjonsinstrumentbrett |
| REVISION_DASHBOARD_DELETE   | `1903` | Tilgang til å slette Revisjonsdashbord | Kan slette revisjonsinstrumentbrett |
| DOCUMENT_AI_REVISION        | `1900` | Tilgang til KI Revisjon | Tilgang til AI-revisjonsfunksjonen |

## Utgiver-tillatelser

| Rolle                                | Id    | Knapp tittel | Beskrivelse                    |
| ------------------------------------ | ----- | ------------ | ------------------------------ |
| PUBLISHER_UPDATE_PERMISSION          | `131` | Oppdater forlegger | Kan oppdatere utgiver           |
| PUBLISHER_CREATE_PACKAGE_PERMISSION  | `132` | Lag innholdspakke | Kan opprette utgiver-pakker     |
| PUBLISHER_UPDATE_PACKAGE_PERMISSION  | `133` | Oppdater forlegger pakke | Kan oppdatere utgiver-pakker    |
| PUBLISHER_PUBLISH_PERMISSION         | `134` | Publiser | Kan publisere pakker            |

> Kun tilgjengelig hvis du har markedsplass-støtte under kontrakt

## Markedsplass-tillatelser

| Rolle                | Id    | Knapp tittel | Beskrivelse                    |
| -------------------- | ----- | ------------ | ------------------------------ |
| MARKETPLACE_PURCHASE | `141` | Markedsplass kjøp | Kan kjøpe på markedsplass      |
| MARKETPLACE_IMPORT   | `142` | Importer fra markedsplassen | Kan importere fra markedsplass |

> Kun tilgjengelig hvis du har markedsplass-støtte under kontrakt

## Integrasjons-tillatelser

| Rolle                | Id    | Knapp tittel | Beskrivelse                   |
| -------------------- | ----- | ------------ | ----------------------------- |
| INTEGRATIONS_UPDATE  | `151` | Integrasjons oppdateringer | Kan oppdatere integrasjoner   |

> Kun tilgjengelig hvis du har integrasjons-støtte under kontrakt

## Arkiv-tillatelser

| Rolle                      | Id    | Knapp tittel | Beskrivelse                                 |
| -------------------------- | ----- | ------------ | ------------------------------------------- |
| EXPORT_TO_EXTERNAL_ARCHIVE | `500` | Kan eksportere dokumenter til eksternt arkiv | Kan eksportere dokumenter til eksternt arkiv |
| ADMIN_EXTERNAL_ARCHIVE     | `501` | Kan administrere eksterne arkivinnstillinger | Kan administrere innstillinger for eksternt arkiv |

## AI-funksjons-tillatelser

| Rolle                    | Id    | Knapp tittel | Beskrivelse                        |
| ------------------------ | ----- | ------------ | ---------------------------------- |
| AI_DOCUMENT_SEARCH       | `800` | Tilgang til KI Document Søk | Tilgang til AI-dokumentsøk         |
| AI_CREATE_QUESTIONNAIRE  | `801` | Tilgang til KI opprette spørreskjema | Tilgang til AI-spørreundersøkelseslaging |
| AI_CASE_SEARCH           | `802` | Tilgang til KI Sakssøk | Tilgang til AI-saksøk              |
| AI_TRANSLATE             | `803` | KI Oversettelse | Tilgang til AI-oversettelse        |

## Enhet- og ID-tillatelser

| Rolle              | Id    | Knapp tittel | Beskrivelse                  |
| ------------------ | ----- | ------------ | ---------------------------- |
| OVERRIDE_ENTITY_ID | `1200` | Overskriv Entitets-ID | Kan overstyresenhets-ID-er   |

## Hensetting (SCIM)-tillatelser

| Rolle                | Id    | Knapp tittel | Beskrivelse                          |
| -------------------- | ----- | ------------ | ------------------------------------ |
| PROVISIONING_CREATE  | `1300` | Provisioning (SCIM) Kan opprette en bruker | Kan opprette brukere via hensetting |
| PROVISIONING_UPDATE  | `1301` | Provisioning (SCIM) Kan oppdatere en bruker | Kan oppdatere brukere via hensetting |
| PROVISIONING_DELETE  | `1302` | Provisioning (SCIM) Kan slette en bruker | Kan slette brukere via hensetting   |
| PROVISIONING_SEARCH  | `1303` | Provisioning (SCIM) Kan søke etter brukere | Kan søke etter brukere via hensetting |

## Statusside-tillatelser

| Rolle                  | Id    | Knapp tittel | Beskrivelse                       |
| ---------------------- | ----- | ------------ | --------------------------------- |
| ACCESS_STATUS_RISK     | `1501` | Tilgang til Risiko status side | Tilgang til risiko statusside     |
| ACCESS_STATUS_MESSAGES | `1502` | Tilgang til Melding status side | Tilgang til meldings statusside   |
| ACCESS_STATUS_ACTION   | `1503` | Tilgang til Tiltak status side | Tilgang til handlings statusside  |
| ACCESS_STATUS_DOCUMENTS | `1504` | Tilgang til Dokument status side | Tilgang til dokument statusside   |

## Rapporttilgangstillatelser

| Rolle                      | Id    | Knapp tittel | Beskrivelse                    |
| -------------------------- | ----- | ------------ | ------------------------------ |
| MENU_REPORT_CASES          | `1600` | Tilgang til Saker rapporter | Tilgang til saksrapporter      |
| MENU_REPORT_CASES_RISK     | `1601` | Tilgang til Risiko rapporter | Tilgang til risikorapporter    |
| MENU_REPORT_QUESTIONNAIRES | `1602` | Tilgang til Spørreskjema rapporter | Tilgang til spørreundersøkelsesrapporter |
| MENU_REPORT_QUERIES        | `1603` | Tilgang til Spørringer rapporter | Tilgang til spørringsrapporter |

## Kontakt- og systemtillatelser

| Rolle                        | Id    | Knapp tittel | Beskrivelse                                       |
| ---------------------------- | ----- | ------------ | ------------------------------------------------- |
| SYSTEM_ADMINISTRATOR_CONTACT | `200` | Kontaktperson for brukere | Systemadministrator-kontakt (super bruker-kontakt) |
