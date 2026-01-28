---
title: "Application Permissions"
description: "In this section we provide an overview of the permissions (roles) provided on the platform."
lead: "In this section we provide an overview of the permissions (roles) provided on the platform."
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

## Superuser permissions

| Role                      | Id    | Button Title | Description                                                                    |
| ------------------------- | ----- | ------------ | ------------------------------------------------------------------------------ |
| MENU_QMPLUS_SUPERADMIN    | `0`   | Superuser | Super-user system rights for QM+ platform (system internal use only)|

## System administrator permissions

| Role                        | Id  | Button Title | Description                                                                                  |
| --------------------------- | --- | ------------ | -------------------------------------------------------------------------------------------- |
| ACCESS_SYSTEM_ADMINISTRATOR | `9` | System administrator | Can create, update, and delete user types as well as assign user types and roles to users|

> `MENU_ADMIN_USERS` gives access to update all user settings except the user type settings. To update user types and roles, you also need the `ACCESS_SYSTEM_ADMINISTRATOR` role. This ensures only select people can change the access levels of a user.

## Administrator menu access permissions

| Role                          | Id    | Button Title | Description                                        |
| ----------------------------- | ----- | ------------ | -------------------------------------------------- |
| MENU_ADMIN                    | `14`  | Access Admin | Access to the Administrator Menu                   |
| MENU_ADMIN_USERS              | `1`   | Access Administer Users | Access to Administer Users                         |
| MENU_ADMIN_USER_TYPES         | `3`   | Access Administer Usertypes | Access to Administer User Types                    |
| MENU_ADMIN_DEPARTMENTS        | `2`   | Access Administer Departments | Access to Administer Departments                   |
| MENU_ADMIN_CATEGORIES         | `4`   | Access Administer Categories | Access to Administer Categories                    |
| MENU_ADMIN_FORMS              | `5`   | Access Administer Forms | Access to Administer Forms                         |
| MENU_ADMIN_RULES              | `6`   | Access Administer Rules | Access to Administer Rules                         |
| MENU_ADMIN_DOCUMENTS          | `7`   | Access Administer Documents | Access to Administer Documents (menu tab only)     |
| MENU_ADMIN_ROLES              | `8`   | Access Administer Roles | Access to Administer Roles                         |
| MENU_ADMIN_WORKFLOW           | `86`  | Access Administer Workflows | Access to Administer Workflows                     |
| MENU_ADMIN_LISTS              | `90`  | Access Administer Lists | Access to Administer Lists                         |
| MENU_ADMIN_RISK_MODELS        | `170` | Access Administer Riskmodels | Access to Administer Risk Models                   |
| MENU_ADMIN_USER_ACCESS        | `171` | Access Administer API Tokens | Access to Administer API Tokens                    |
| MENU_ADMIN_ACTIVITIES         | `66`  | Activity administrator | Activity Administrator (create/alter/delete activities in own organization) |
| MENU_ADMIN_REPORTS            | `91`  | Report administrator | Report Administrator (graph reports)               |
| MENU_ADMIN_TASK_TEMPLATE_MENU | `92`  | Task Templates administrator | Task Templates Administrator                       |
| MENU_ADMIN_LINKS              | `600` | Can Manage Links (QR) | Manage Links (QR codes)                            |
| MENU_ADMIN_TOOLS              | `700` | Access to Tools | Access to Tools                                    |
| MENU_ADMIN_TAG_CLOUDS         | `3000` | Access Administer Tag Clouds | Administer Tag Clouds                             |

## Menu and feature access permissions

| Role                     | Id    | Button Title | Description                                    |
| ------------------------ | ----- | ------------ | ---------------------------------------------- |
| MENU_DOCUMENTS           | `12`  | Documents | Access to Documents View                       |
| MENU_ACTIVITYPLAN        | `15`  | Activity plan | Access to Activity Plan View                   |
| MENU_CASES               | `29`  | Cases | Access to Cases View                           |
| MENU_NAVIGATOR           | `64`  | Navigator | Access to Department Navigator                 |
| MENU_GRAPHS_USER_REPORTS | `70`  | Reports | Access to Reports                              |
| MENU_HOME                | `80`  | Home | Access to Home (can login)                     |
| MENU_SEARCH              | `83`  | Search | Can search (shows search bar)                  |
| MENU_CASE_BOARD          | `110` | Caseboard | Access to Case Board                           |
| MENU_CASE_BOARD_SUB_MENUS | `1800` | Access to Case board sub menus | Access to Case Board sub-menus                |
| MENU_DASHBOARD           | `123` | Dashboards | Access to Dashboards                           |
| MENU_PUBLISHER           | `130` | Publisher menu | Access to Publisher Menu                       |
| MENU_MARKETPLACE         | `140` | Marketplace | Access to Marketplace                          |
| MENU_INTEGRATIONS        | `150` | Integrations | Access to Integrations Menus                   |
| MENU_QUESTIONNAIRES      | `190` | Questionnaires | Access to Questionnaires Menu                  |
| MENU_SETTINGS            | `33`  | Settings | Access to Settings/Preferences Menus           |
| MENU_CASE_MESSAGES       | `230` | Message Cases | Access to Message Cases                        |
| MENU_CASE_ACTION         | `231` | Action Cases | Access to Action Cases                         |
| MENU_CASE_HEARING        | `232` | Hearing Cases | Access to Hearing Cases                        |
| MENU_CASE_AUDIT          | `233` | Audit Cases | Access to Audit Cases                          |
| MENU_CASE_DOCUMENT       | `234` | Document Cases | Access to Document Cases                       |
| MENU_REVISIONS           | `237` | Revisions | Access to Revisions                            |
| MENU_STATUS              | `1500` | Status menu | Access to Status menu                         |
| MENU_RISK_ANALYSIS       | `1400` | Access to Risk Analysis | Access to Risk Analysis                        |

## Message and case permissions

| Role                              | Id    | Button Title | Description                                   |
| --------------------------------- | ----- | ------------ | --------------------------------------------- |
| ACCESS_CONTENT_ADMINISTRATOR      | `19`  | Content administrator | Content administrator                         |
| ACCESS_CREATE_MESSAGE             | `53`  | Create / Edit message | Can create / edit messages                    |
| ACCESS_PROCESS_MESSAGE            | `55`  | Process message | Can process messages                          |
| ACCESS_SEE_ALL_MESSAGES           | `57`  | See all messages | Can see all messages (regardless of form roles) |
| ACCESS_EDIT_OTHER_USERS_MESSAGE   | `58`  | Edit other users message | Can edit other users' messages                |
| ACCESS_MOVE_MESSAGE               | `81`  | Move message | Can move messages between departments         |
| ACCESS_SEE_OTHER_USERS_CASES      | `88`  | See other users cases | Can see other users' cases                    |
| ACCESS_PROCESS_ACTION             | `160` | Access process action | Can process actions                           |
| DELETE_PROCESS_CASE               | `161` | Delete case | Can delete cases                              |
| CLOSE_PROCESS_MESSAGE             | `162` | Close message | Can close messages                            |
| ACCESS_PROCESS_DOCUMENT           | `163` | Process document | Can process documents                         |
| ACCESS_PROCESS_HEARING            | `164` | Process hearing | Can process hearings                          |
| ACCESS_PROCESS_AUDIT              | `165` | Process audit | Can process audits                            |

## Questionnaire and form permissions

| Role                                    | Id    | Button Title | Description                                      |
| --------------------------------------- | ----- | ------------ | ------------------------------------------------ |
| ACCESS_EDIT_OTHER_USERS_QUESTIONNAIRE   | `59`  | Edit other users questionnaire | Can edit other users' questionnaires             |
| ACCESS_CREATE_OTHER_USERS_QUESTIONNAIRE | `60`  | Answer other users questionnaires | Can answer other users' questionnaires           |
| ACCESS_HIDDEN_FIELDS                    | `61`  | Access hidden fields in form entries | Can access hidden fields in form entries         |
| QUESTIONNAIRE_DELETE_PERMISSION         | `900` | Can delete questionnaires | Can delete questionnaires                        |
| QUESTIONNAIRE_ADVANCED_LAYOUT           | `901` | Can create advanced questionnaires | Can create advanced questionnaires               |
| EXTERNAL_FORMS_CREATE                   | `701` | Access to External Forms Create | Access to create external forms                  |
| EXTERNAL_FORMS_UPDATE                   | `702` | Access to External Forms Update | Access to update external forms                  |
| EXTERNAL_FORMS_DELETE                   | `703` | Access to External Forms Delete | Access to delete external forms                  |
| EXTERNAL_FORMS_PUBLISH                  | `704` | Access to External Forms Publish | Access to publish external forms                 |

## Case handling and notification permissions

| Role                                            | Id    | Button Title | Description                              |
| ----------------------------------------------- | ----- | ------------ | ---------------------------------------- |
| BEHAVIOUR_DEFAULT_MESSAGE_RECEIVER              | `50`  | Default message receiver | Default message receiver for department  |
| BEHAVIOUR_DEFAULT_POSSIBLE_MESSAGE_RECEIVER     | `51`  | Default possible message receiver | Default possible message receiver        |
| BEHAVIOUR_DEFAULT_POSSIBLE_INFORMATION_RECEIVER | `52`  | Default possible information receiver | Default possible information receiver    |

## Dashboard permissions

| Role                            | Id    | Button Title | Description                              |
| ------------------------------- | ----- | ------------ | ---------------------------------------- |
| DASHBOARD_CREATE_PERMISSION     | `120` | Create Dashboards | Can create dashboards                    |
| DASHBOARD_UPDATE_PERMISSION     | `121` | Update Dashboards | Can update dashboards                    |
| DASHBOARD_DELETE_PERMISSION     | `122` | Delete Dashboards | Can delete dashboards                    |
| DASHBOARD_ADD_GENERAL_COMPONENT | `124` | Create dashboard general components | Can create dashboard general components  |

## Revision dashboard permissions

| Role                        | Id    | Button Title | Description                       |
| --------------------------- | ----- | ------------ | --------------------------------- |
| REVISION_DASHBOARD_CREATE   | `1901` | Access to create Revision dashboard | Can create revision dashboards   |
| REVISION_DASHBOARD_UPDATE   | `1902` | Access to update Revision dashboard | Can update revision dashboards   |
| REVISION_DASHBOARD_DELETE   | `1903` | Access to delete Revision dashboard | Can delete revision dashboards   |
| DOCUMENT_AI_REVISION        | `1900` | Access to AI Revision | Access to AI Revision feature    |

## Publisher permissions

| Role                                | Id    | Button Title | Description                    |
| ----------------------------------- | ----- | ------------ | ------------------------------ |
| PUBLISHER_UPDATE_PERMISSION         | `131` | Update publisher | Can update publisher           |
| PUBLISHER_CREATE_PACKAGE_PERMISSION | `132` | Create publisher package | Can create publisher packages  |
| PUBLISHER_UPDATE_PACKAGE_PERMISSION | `133` | Update publisher package | Can update publisher packages  |
| PUBLISHER_PUBLISH_PERMISSION        | `134` | Publish right | Can publish packages           |

> Only available if you have Marketplace support contracted

## Marketplace permissions

| Role                 | Id    | Button Title | Description           |
| -------------------- | ----- | ------------ | --------------------- |
| MARKETPLACE_PURCHASE | `141` | Marketplace purchase | Can purchase in marketplace |
| MARKETPLACE_IMPORT   | `142` | Marketplace import | Can import from marketplace |

> Only available if you have Marketplace support contracted

## Integration permissions

| Role                | Id    | Button Title | Description              |
| ------------------- | ----- | ------------ | ------------------------ |
| INTEGRATIONS_UPDATE | `151` | Integration update | Can update integrations  |

> Only available if you have Integrations support contracted

## Archive permissions

| Role                      | Id    | Button Title | Description                            |
| ------------------------- | ----- | ------------ | -------------------------------------- |
| EXPORT_TO_EXTERNAL_ARCHIVE | `500` | Can export documents to external archive | Can export documents to external archive |
| ADMIN_EXTERNAL_ARCHIVE     | `501` | Can administer external archive settings | Can administer external archive settings |

## AI feature permissions

| Role                   | Id    | Button Title | Description                    |
| ---------------------- | ----- | ------------ | ------------------------------ |
| AI_DOCUMENT_SEARCH     | `800` | Access to AI Document Search | Access to AI Document Search   |
| AI_CREATE_QUESTIONNAIRE | `801` | Access to AI Create Questionnaire | Access to AI Create Questionnaire |
| AI_CASE_SEARCH         | `802` | Access to AI Case Search | Access to AI Case Search       |
| AI_TRANSLATE           | `803` | AI Translation | Access to AI Translation       |

## Entity and ID permissions

| Role               | Id    | Button Title | Description              |
| ------------------ | ----- | ------------ | ------------------------ |
| OVERRIDE_ENTITY_ID | `1200` | Override Entity ID | Can override entity IDs  |

## Provisioning (SCIM) permissions

| Role                  | Id    | Button Title | Description                      |
| --------------------- | ----- | ------------ | -------------------------------- |
| PROVISIONING_CREATE   | `1300` | Provisioning (SCIM) Can create users | Can create users via provisioning |
| PROVISIONING_UPDATE   | `1301` | Provisioning (SCIM) Can update users | Can update users via provisioning |
| PROVISIONING_DELETE   | `1302` | Provisioning (SCIM) Can delete users | Can delete users via provisioning |
| PROVISIONING_SEARCH   | `1303` | Provisioning (SCIM) Can search for users | Can search for users via provisioning |

## Status page permissions

| Role                        | Id    | Button Title | Description                   |
| --------------------------- | ----- | ------------ | ----------------------------- |
| ACCESS_STATUS_RISK          | `1501` | Access to Risk status page | Access to Risk status page    |
| ACCESS_STATUS_MESSAGES      | `1502` | Access to Message status page | Access to Message status page |
| ACCESS_STATUS_ACTION        | `1503` | Access to Action status page | Access to Action status page  |
| ACCESS_STATUS_DOCUMENTS     | `1504` | Access to Document status page | Access to Document status page |

## Report access permissions

| Role                       | Id    | Button Title | Description                    |
| -------------------------- | ----- | ------------ | ------------------------------ |
| MENU_REPORT_CASES          | `1600` | Access to Cases reports | Access to Cases reports        |
| MENU_REPORT_CASES_RISK     | `1601` | Access to Risk reports | Access to Risk reports         |
| MENU_REPORT_QUESTIONNAIRES | `1602` | Access to Questionnaires reports | Access to Questionnaires reports |
| MENU_REPORT_QUERIES        | `1603` | Access to Queries reports | Access to Queries reports      |

## Contact and system permissions

| Role                         | Id    | Button Title | Description                                       |
| ---------------------------- | ----- | ------------ | ------------------------------------------------- |
| SYSTEM_ADMINISTRATOR_CONTACT | `200` | User Administrator Contact | System administrator contact (super user contact) |