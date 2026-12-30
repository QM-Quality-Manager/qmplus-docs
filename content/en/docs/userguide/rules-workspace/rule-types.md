---
title: "Choose the right workflow rule type"
linkTitle: "Rule types"
description: "Decide whether a person should handle a new message, help with a case, approve an action or receive an escalation."
date: 2026-12-28
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
search_terms: ["Approver", "Approve action"]
tags: ["Rules", "Workflow rules", "Case handlers", "Escalation"]
preview_image: people.png
weight: 3
group: 1
---

Choose **Case type** first. If you are handling a report and a follow-up action, decide which of the two needs the rule. A rule for the report can have a different purpose from a rule for the repair.

## Match the rule to the task

| Goal | Case type | Rule type |
| --- | --- | --- |
| Offer a handler during registration | Message | **Early case handlers** |
| Include another handler during processing | Any available case type | **Extra case handlers** |
| Include a person when an action needs approval | Action | **Approve action** |
| Identify a handler when a case escalates | Any available case type | **Escalation case handlers** |
| Start a message in a particular status | Message | **Override case status when category selected** |

The editor offers **Message**, **Action**, **Hearing**, **Audit** and **Document**. Use **Action** for the person who should approve the handrail repair. **Approve action** identifies possible approvers. The approver still makes the decision.

An escalation rule identifies people. Check the escalation settings in the form or workflow to find out when escalation occurs. For a notice on creation or closure, choose a [notification rule](../notifications/).

## Separate people from roles {#roles}

Use **Select users** for the named people the rule should return. For handler rules, **Select roles** lets you add roles that can apply to the case. Verify these separately. A role on its own does not fill the required **Users** field.

When a handler rule supplies roles, they can replace the defaults on a new deviation. [Check access after routing with two handlers](../../permissions/restrict-deviations/#verify).

## Check the form too

A form can limit the handlers offered during registration. If the simulator finds the right person but the form omits them, review the form's case-handler field, including its options for early and extra handlers. Check the department and the person's access as well.

[How do workflows and rules work together?](../../../explanation/workflow-and-rules/)
