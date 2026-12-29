---
title: "Set up and simulate an advanced escalation"
linkTitle: "Set up and simulate an advanced escalation"
description: "Check when an overdue case changes hands and explain which policy matched."
weight: 5
group: 1
tags: ["Case settings and notifications", "Escalations", "Plan one overdue example"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Escalations in QM+](https://qmplus.app/module/admin/workflow-hub/escalations). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

## Plan one overdue example {#steps}

1. Open **Admin → Workflows & Rules → Escalations**. Read access lets you inspect the workspace. Editing requires write access or system administrator access. The [handler rule](../../rules-workspace/rule-types/) answers who can take over.
2. Under policies, choose the trigger and case type. For example, start with an overdue message, add a stage for the supervisor and choose the delay. Select the applicable business calendar if the delay follows working time.
3. Validate and save the draft. Check the binding for the school, form or workflow and any competing priorities. Simulate a case just before and just after the threshold. Compare the selected policy, stage, calculated time and recipient.

## Check the result {#check}

When the configuration should apply, check publication and the active binding. For a missed escalation, inspect the run history and decision explanation. Check holidays, the supervisor relationship and whether escalation is enabled for that case type.
