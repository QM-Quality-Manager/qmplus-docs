---
title: "How do workflows and rules work together?"
description: "Two reports can follow the same steps while different people handle them. A loose handrail at a school illustrates the difference."
date: "2026-12-30"
lastmod: "2026-12-30"
tags: ["Workflows", "Rules", "Case handlers"]
search_terms: ["Workflow vs rule", "Who handles a case", "Why is the case handler missing", "Workflow assignment"]
audience: "admin"
weight: 30
---

## What can happen next? {#workflow}

A handrail is loose. The report starts in *New*. The transition *Start review* moves it to *In review*, where *Close case* becomes available. The **status** tells the handler where the case is. A **transition** defines a move. A **dialog** can collect information during that move, such as a reason for rejection.

With this design, knowing who the handler is still leaves the report in *New*. The handler has to start the review before closing the case. [See the three statuses in the designer](../../userguide/workflow-designer/first-workflow/).

## Who can help? {#rule}

An **Extra case handlers** rule includes the safety coordinator for high-priority messages. Compare two otherwise identical reports. The high-priority one matches that rule. A low-priority one follows the same transitions without the extra person from this rule. A different rule could still include the coordinator.

The [rule type](../../userguide/rules-workspace/rule-types/) determines the effect. For example, another rule type can change the initial status based on a category. Naming a rule “High priority” has no effect on which reports match.

## Why a match may surprise you {#access}

The simulator shows which rules match the values you supply. The form can also limit the handlers offered at registration. A person named in a rule and a role required to open a case serve different purposes. Roles supplied by a handler rule can even replace the [roles from the form](../form-and-case-access/).

[Practise with the handrail report](../../userguide/rules-workspace/first-rule/) or [test an existing rule](../../userguide/rules-workspace/simulate/).
