---
title: "Custom permissions on forms and messages"
description: "Which roles does a new report receive? Compare the two lists on a form and check what changes for an existing case."
tags: ["Custom roles", "Forms", "Case access"]
search_terms: ["Custom permissions", "Form access roles", "Entry permissions", "Custom roles for new entries"]
lastmod: 2026-12-30
audience: "admin"
updated: true
date: 2020-10-06T08:48:57+00:00
draft: false
images: []
menu:
  docs:
    parent: "references"
weight: 100
toc: true
---

## Default roles on a new report {#overview}

Under **Overview → Permissions**, the upper list, **Form access roles**, controls who can use the form. The switch **Add roles to form entries on creation** determines which list supplies the initial roles for a new report.

| Switch | Custom roles for new entries | Initial roles from the form |
| --- | --- | --- |
| Off | Ignored | The upper list. An empty upper list supplies no roles. |
| On | One or more roles | Only the lower list. |
| On | Empty | None, even if the upper list contains roles. |

A matching [case handler rule with roles](../../userguide/rules-workspace/rule-types/#roles) can replace those defaults. Changing the lists later leaves the roles stored on earlier cases intact. The current form restrictions can still affect access when someone opens a case.

## Permissions that affect access {#global-override-permissions}

### Forms

[5 · Access Administer Forms](../permissions/#role-5) opens the editor. [53](../permissions/#role-53) concerns registering a message. An administrator’s view is a poor test of what a reporter can do.

### Messages

| Permission | Scope |
| --- | --- |
| [57 · See all messages](../permissions/#role-57) | Broad message visibility across form roles. Other case types have their own permissions. |
| [88 · See other users cases](../permissions/#role-88) | Access to other users’ cases where this permission is checked. |

Neither permission guarantees that a user can open every case. QMPlus checks roles stored on the case before general permissions. See [the order of case access checks](../case_access/) and [why reporting and handling can differ](../../explanation/form-and-case-access/).

To check a configuration, [compare two handlers using the same new report](../../userguide/permissions/restrict-deviations/#verify).
