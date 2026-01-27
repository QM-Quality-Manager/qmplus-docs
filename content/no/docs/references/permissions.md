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

| Rolle                     | Id    | Beskrivelse                                                                    |
| ------------------------- | ----- | ------------------------------------------------------------------------------ |
| MENU_QMPLUS_SUPERADMIN    | `0`   | Super-bruker systemrettigheter for QM+ plattformen (kun internt systembruk)   |

## Systemadministrator-tillatelser

| Rolle                       | Id  | Beskrivelse                                                                                  |
| --------------------------- | --- | -------------------------------------------------------------------------------------------- |
| ACCESS_SYSTEM_ADMINISTRATOR | `9` | Kan opprette, oppdatere og slette brukertyper samt tildele brukertyper og roller til brukere |

> `MENU_ADMIN_USERS` gir tilgang til å oppdatere alle brukerinnstillinger bortsett fra innstillinger for brukertyper. For å oppdatere brukertyper og roller, trenger du også rollen `ACCESS_SYSTEM_ADMINISTRATOR`. Dette sikrer at bare utvalgte personer kan endre tilgangsnivået til en bruker.

## Administrator-meny-tillatelser

| Rolle                         | Id    | Beskrivelse                                        |
| ----------------------------- | ----- | -------------------------------------------------- |
| MENU_ADMIN                    | `14`  | Tilgang til administratormeny                      |
| MENU_ADMIN_USERS              | `1`   | Tilgang til å administrere brukere                 |
| MENU_ADMIN_USER_TYPES         | `3`   | Tilgang til å administrere brukertyper             |
| MENU_ADMIN_DEPARTMENTS        | `2`   | Tilgang til å administrere avdelinger              |
| MENU_ADMIN_CATEGORIES         | `4`   | Tilgang til å administrere kategorier              |
| MENU_ADMIN_FORMS              | `5`   | Tilgang til å administrere skjemaer                |
| MENU_ADMIN_RULES              | `6`   | Tilgang til å administrere regler                  |
| MENU_ADMIN_DOCUMENTS          | `7`   | Tilgang til å administrere dokumenter (kun menyfane) |
| MENU_ADMIN_ROLES              | `8`   | Tilgang til å administrere roller                  |
| MENU_ADMIN_WORKFLOW           | `86`  | Tilgang til å administrere arbeidsflyter            |
| MENU_ADMIN_LISTS              | `90`  | Tilgang til å administrere lister                  |
| MENU_ADMIN_RISK_MODELS        | `170` | Tilgang til å administrere risikomodeller          |
| MENU_ADMIN_USER_ACCESS        | `171` | Tilgang til å administrere API-tokens              |
| MENU_ADMIN_ACTIVITIES         | `66`  | Aktivitetsadministrator (opprett/endre/slett aktiviteter i egen organisasjon) |
| MENU_ADMIN_REPORTS            | `91`  | Rapportadministrator (grafikk rapporter)           |
| MENU_ADMIN_TASK_TEMPLATE_MENU | `92`  | Oppgavemallenes administrator                      |
| MENU_ADMIN_LINKS              | `600` | Håndter lenker (QR-koder)                          |
| MENU_ADMIN_TOOLS              | `700` | Tilgang til verktøy                                |
| MENU_ADMIN_TAG_CLOUDS         | `3000` | Administrer merkeordskyer                         |

## Meny- og funksjonstillatelser

| Rolle                    | Id    | Beskrivelse                                    |
| ------------------------ | ----- | ---------------------------------------------- |
| MENU_DOCUMENTS           | `12`  | Tilgang til dokumentvisning                    |
| MENU_ACTIVITYPLAN        | `15`  | Tilgang til aktivitetsplanvisning              |
| MENU_CASES               | `29`  | Tilgang til saksvisning                        |
| MENU_NAVIGATOR           | `64`  | Tilgang til avdelingsnavigator                 |
| MENU_GRAPHS_USER_REPORTS | `70`  | Tilgang til rapporter                          |
| MENU_HOME                | `80`  | Tilgang til hjem (kan logge inn)                |
| MENU_SEARCH              | `83`  | Kan søke (viser søkestolpen)                    |
| MENU_CASE_BOARD          | `110` | Tilgang til sakstavle                          |
| MENU_CASE_BOARD_SUB_MENUS | `1800` | Tilgang til sakstavlens undermenyer            |
| MENU_DASHBOARD           | `123` | Tilgang til instrumentbrett                     |
| MENU_PUBLISHER           | `130` | Tilgang til utgivermenyen                       |
| MENU_MARKETPLACE         | `140` | Tilgang til markedsplass                       |
| MENU_INTEGRATIONS        | `150` | Tilgang til integrasjonsmenyer                  |
| MENU_QUESTIONNAIRES      | `190` | Tilgang til spørreundersøkelsesmenyen           |
| MENU_SETTINGS            | `33`  | Tilgang til innstillinger/preferansemenyer      |
| MENU_CASE_MESSAGES       | `230` | Tilgang til meldingssaker                       |
| MENU_CASE_ACTION         | `231` | Tilgang til handlingssaker                      |
| MENU_CASE_HEARING        | `232` | Tilgang til høringssaker                        |
| MENU_CASE_AUDIT          | `233` | Tilgang til revisjonssakser                     |
| MENU_CASE_DOCUMENT       | `234` | Tilgang til dokumentsaker                       |
| MENU_REVISIONS           | `237` | Tilgang til revisjoner                          |
| MENU_STATUS              | `1500` | Tilgang til statusmenyen                       |
| MENU_RISK_ANALYSIS       | `1400` | Tilgang til risikoanalyse                       |

## Meldings- og sakstillatelser

| Rolle                            | Id    | Beskrivelse                                   |
| -------------------------------- | ----- | --------------------------------------------- |
| ACCESS_CONTENT_ADMINISTRATOR     | `19`  | Innholdsadministrator                         |
| ACCESS_CREATE_MESSAGE            | `53`  | Kan opprette / redigere meldinger             |
| ACCESS_PROCESS_MESSAGE           | `55`  | Kan behandle meldinger                        |
| ACCESS_SEE_ALL_MESSAGES          | `57`  | Kan se alle meldinger (uavhengig av skjemaroller) |
| ACCESS_EDIT_OTHER_USERS_MESSAGE  | `58`  | Kan redigere andres meldinger                 |
| ACCESS_MOVE_MESSAGE              | `81`  | Kan flytte meldinger mellom avdelinger        |
| ACCESS_SEE_OTHER_USERS_CASES     | `88`  | Kan se andres saker                           |
| ACCESS_PROCESS_ACTION            | `160` | Kan behandle handlinger                       |
| DELETE_PROCESS_CASE              | `161` | Kan slette saker                              |
| CLOSE_PROCESS_MESSAGE            | `162` | Kan lukke meldinger                           |
| ACCESS_PROCESS_DOCUMENT          | `163` | Kan behandle dokumenter                       |
| ACCESS_PROCESS_HEARING           | `164` | Kan behandle høringer                         |
| ACCESS_PROCESS_AUDIT             | `165` | Kan behandle revisjoner                       |

## Spørreundersøkelses- og skjematillatelser

| Rolle                                  | Id    | Beskrivelse                                      |
| -------------------------------------- | ----- | ------------------------------------------------ |
| ACCESS_EDIT_OTHER_USERS_QUESTIONNAIRE  | `59`  | Kan redigere andres spørreundersøkelser          |
| ACCESS_CREATE_OTHER_USERS_QUESTIONNAIRE | `60`  | Kan svare på andres spørreundersøkelser         |
| ACCESS_HIDDEN_FIELDS                   | `61`  | Kan få tilgang til skjulte felt i skjemainnsendinger |
| QUESTIONNAIRE_DELETE_PERMISSION        | `900` | Kan slette spørreundersøkelser                   |
| QUESTIONNAIRE_ADVANCED_LAYOUT          | `901` | Kan opprette avanserte spørreundersøkelser      |
| EXTERNAL_FORMS_CREATE                  | `701` | Tilgang til å opprette eksterne skjemaer        |
| EXTERNAL_FORMS_UPDATE                  | `702` | Tilgang til å oppdatere eksterne skjemaer       |
| EXTERNAL_FORMS_DELETE                  | `703` | Tilgang til å slette eksterne skjemaer          |
| EXTERNAL_FORMS_PUBLISH                 | `704` | Tilgang til å publisere eksterne skjemaer       |

## Saksbehandlings- og varselstillatelser

| Rolle                                          | Id    | Beskrivelse                              |
| ---------------------------------------------- | ----- | ---------------------------------------- |
| BEHAVIOUR_DEFAULT_MESSAGE_RECEIVER             | `50`  | Standard meldingsmottaker for avdeling   |
| BEHAVIOUR_DEFAULT_POSSIBLE_MESSAGE_RECEIVER    | `51`  | Mulig standard meldingsmottaker          |
| BEHAVIOUR_DEFAULT_POSSIBLE_INFORMATION_RECEIVER | `52`  | Mulig standard informasjonsmottaker      |

## Instrumentbrett-tillatelser

| Rolle                           | Id    | Beskrivelse                              |
| ------------------------------- | ----- | ---------------------------------------- |
| DASHBOARD_CREATE_PERMISSION     | `120` | Kan opprette instrumentbrett             |
| DASHBOARD_UPDATE_PERMISSION     | `121` | Kan oppdatere instrumentbrett            |
| DASHBOARD_DELETE_PERMISSION     | `122` | Kan slette instrumentbrett               |
| DASHBOARD_ADD_GENERAL_COMPONENT | `124` | Kan opprette instrumentbrett-komponenter |

## Revisjons-instrumentbrett-tillatelser

| Rolle                       | Id    | Beskrivelse                        |
| --------------------------- | ----- | ---------------------------------- |
| REVISION_DASHBOARD_CREATE   | `1901` | Kan opprette revisjonsinstrumentbrett |
| REVISION_DASHBOARD_UPDATE   | `1902` | Kan oppdatere revisjonsinstrumentbrett |
| REVISION_DASHBOARD_DELETE   | `1903` | Kan slette revisjonsinstrumentbrett |
| DOCUMENT_AI_REVISION        | `1900` | Tilgang til AI-revisjonsfunksjonen |

## Utgiver-tillatelser

| Rolle                                | Id    | Beskrivelse                    |
| ------------------------------------ | ----- | ------------------------------ |
| PUBLISHER_UPDATE_PERMISSION          | `131` | Kan oppdatere utgiver           |
| PUBLISHER_CREATE_PACKAGE_PERMISSION  | `132` | Kan opprette utgiver-pakker     |
| PUBLISHER_UPDATE_PACKAGE_PERMISSION  | `133` | Kan oppdatere utgiver-pakker    |
| PUBLISHER_PUBLISH_PERMISSION         | `134` | Kan publisere pakker            |

> Kun tilgjengelig hvis du har markedsplass-støtte under kontrakt

## Markedsplass-tillatelser

| Rolle                | Id    | Beskrivelse                    |
| -------------------- | ----- | ------------------------------ |
| MARKETPLACE_PURCHASE | `141` | Kan kjøpe på markedsplass      |
| MARKETPLACE_IMPORT   | `142` | Kan importere fra markedsplass |

> Kun tilgjengelig hvis du har markedsplass-støtte under kontrakt

## Integrasjons-tillatelser

| Rolle                | Id    | Beskrivelse                   |
| -------------------- | ----- | ----------------------------- |
| INTEGRATIONS_UPDATE  | `151` | Kan oppdatere integrasjoner   |

> Kun tilgjengelig hvis du har integrasjons-støtte under kontrakt

## Arkiv-tillatelser

| Rolle                      | Id    | Beskrivelse                                 |
| -------------------------- | ----- | ------------------------------------------- |
| EXPORT_TO_EXTERNAL_ARCHIVE | `500` | Kan eksportere dokumenter til eksternt arkiv |
| ADMIN_EXTERNAL_ARCHIVE     | `501` | Kan administrere innstillinger for eksternt arkiv |

## AI-funksjons-tillatelser

| Rolle                    | Id    | Beskrivelse                        |
| ------------------------ | ----- | ---------------------------------- |
| AI_DOCUMENT_SEARCH       | `800` | Tilgang til AI-dokumentsøk         |
| AI_CREATE_QUESTIONNAIRE  | `801` | Tilgang til AI-spørreundersøkelseslaging |
| AI_CASE_SEARCH           | `802` | Tilgang til AI-saksøk              |
| AI_TRANSLATE             | `803` | Tilgang til AI-oversettelse        |

## Enhet- og ID-tillatelser

| Rolle              | Id    | Beskrivelse                  |
| ------------------ | ----- | ---------------------------- |
| OVERRIDE_ENTITY_ID | `1200` | Kan overstyresenhets-ID-er   |

## Hensetting (SCIM)-tillatelser

| Rolle                | Id    | Beskrivelse                          |
| -------------------- | ----- | ------------------------------------ |
| PROVISIONING_CREATE  | `1300` | Kan opprette brukere via hensetting |
| PROVISIONING_UPDATE  | `1301` | Kan oppdatere brukere via hensetting |
| PROVISIONING_DELETE  | `1302` | Kan slette brukere via hensetting   |
| PROVISIONING_SEARCH  | `1303` | Kan søke etter brukere via hensetting |

## Statusside-tillatelser

| Rolle                  | Id    | Beskrivelse                       |
| ---------------------- | ----- | --------------------------------- |
| ACCESS_STATUS_RISK     | `1501` | Tilgang til risiko statusside     |
| ACCESS_STATUS_MESSAGES | `1502` | Tilgang til meldings statusside   |
| ACCESS_STATUS_ACTION   | `1503` | Tilgang til handlings statusside  |
| ACCESS_STATUS_DOCUMENTS | `1504` | Tilgang til dokument statusside   |

## Rapporttilgangstillatelser

| Rolle                      | Id    | Beskrivelse                    |
| -------------------------- | ----- | ------------------------------ |
| MENU_REPORT_CASES          | `1600` | Tilgang til saksrapporter      |
| MENU_REPORT_CASES_RISK     | `1601` | Tilgang til risikorapporter    |
| MENU_REPORT_QUESTIONNAIRES | `1602` | Tilgang til spørreundersøkelsesrapporter |
| MENU_REPORT_QUERIES        | `1603` | Tilgang til spørringsrapporter |

## Kontakt- og systemtillatelser

| Rolle                        | Id    | Beskrivelse                                       |
| ---------------------------- | ----- | ------------------------------------------------- |
| SYSTEM_ADMINISTRATOR_CONTACT | `200` | Systemadministrator-kontakt (super bruker-kontakt) |
