---
title: "Workflow designer glossary"
linkTitle: "Glossary"
description: "Match English controls to Norwegian labels and check what each term means in QM+."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Glossary", "Case handling", "Languages"]
preview_image: graph.png
weight: 16
group: 3
---

## The workflow

| English | Norsk | Meaning |
| --- | --- | --- |
| Workflow | Arbeidsflyt | Statuses, actions and settings for handling cases |
| Case type | Enhetstype | What the workflow handles, such as Message or Document |
| Form type | Skjematype | Connects a form to a message workflow |
| Message | Melding | A report submitted through a message form |
| Case | Sak | The record handled and followed up in the workflow |

## The path through a case

| English | Norsk | Meaning |
| --- | --- | --- |
| Status | Status | Where the case is now, such as New |
| Status group | Statusgruppe | The category behind a status, such as Open |
| Start status | Startstatus | The initial status of a new case |
| Close status | Sluttstatus | The status selected for closure |
| Transition | Overgang | An action between statuses, including back to the same status |
| From status | Fra status | Where the action starts |
| To status | Til status | Where the action ends |
| Dialog | Dialog | Fields displayed when a transition is used |
| Required | Påkrevd | The field must be completed to proceed |

## People and follow-up

| English | Norsk | Meaning |
| --- | --- | --- |
| Case handler | Saksbehandler | Person handling the case |
| Follower | Følger | Person following the case at a selected access level |
| Task | Oppgave | Work to be done within a case |
| Action | Tiltak | Separate follow-up work that can have its own workflow |
| Escalation | Eskalering | Involving others when handling is overdue |
| Hearing | Høring | Gathering feedback on a document |
| Audit | Revisjon | A separate review process |
| New version | Ny versjon | A new edition of the document |

**Remember the distinction.** *Closed* and *Rejected* can belong to the same status group. Only one is selected as the close status in **General**. [Read about status groups](../statuses/).
