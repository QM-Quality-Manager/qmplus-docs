---
title: "Who can report a deviation and who can open the case?"
description: "A teacher can report a loose handrail while a smaller team investigates it. The form and the resulting case answer different access questions."
date: "2026-12-30"
lastmod: "2026-12-30"
tags: ["Forms", "Case access", "Custom roles"]
search_terms: ["Form access vs case access", "Who can report a deviation", "Who can open a deviation", "Why can’t I open a case"]
audience: "admin"
weight: 20
---

## The form is the starting point {#form}

Suppose the school puts *Restricted deviations* on the form itself. The teacher now needs that role to use the form. This suits a team that files its own reports. It also explains why the teacher might lose the route for reporting a hazard.

If all staff should report hazards, the teacher keeps ordinary form access. A separate list on the form can give **new reports** the team role. Which list supplies that role depends on [the switch for new entries](../../references/custom_permissions/#overview). An empty lower list with the switch on supplies no default role.

## A case has its own history {#case}

A matching handler rule can replace the default roles when the report is routed. The roles stored on that case stay in place when someone later edits the form. That is why two reports from the same form can have different requirements. Current form restrictions may also affect opening an older case.

Sam receives the team role through a user type. Alex can handle ordinary messages in the same department. A link from Sam gives Alex the address of the case. QMPlus still [checks Alex’s access](../../references/case_access/), including the roles on that case.

The reporter may see only limited details. A better comparison is [two ordinary handlers opening the same test case](../../userguide/permissions/restrict-deviations/#verify).
