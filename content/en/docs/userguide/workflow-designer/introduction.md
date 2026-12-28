---
title: "How a workflow works"
linkTitle: "Workflow basics"
description: "See how statuses, transitions and dialogs determine what a case handler can do with a report."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Case handling", "Statuses", "Transitions"]
preview_image: graph.png
weight: 1
group: 0
---

A school employee reports a loose handrail. Who should look into it? Can the handler close the case immediately? What should they record if another employee has already reported the same problem?

The form collects the details of the fault. The **workflow** describes how the case moves forward. Several form types can use the same workflow.

## Read one path through a case

| Term | Question | Example |
| --- | --- | --- |
| Status | Where is the case now? | New |
| Transition | What can the handler do? | Start review |
| Destination status | Where does that action lead? | In review |
| Dialog | What information does the handler provide? | A reason if the report is rejected |

![Five statuses with separate paths to Rejected and Closed](graph.png "Follow the arrows from New. Reject leads to Rejected. Start review leads to In review.")

## Decide how much detail you need

Start with the most common outcome. The caretaker inspects the handrail. If someone has already fixed it, the handler can close the case. If it needs repair, the handler can create and track a separate action.

- **Simple process.** Use *New → In review → Closed* when one person can handle the case.
- **Separate outcomes.** Add *Rejected* to distinguish duplicate reports from completed work.
- **Separate action.** Link an action workflow when the repair needs its own owner and status.

## Sketch your process first

Write down who receives the report, what choices they need and how you know the work is finished. Give each transition a verb and each status a name. *Close case* is the action. *Closed* is the result.

The example names are suggestions you enter yourself. Bold text identifies controls in QM+. Select any screenshot to view it at full size.

[Open the designer](../workspace/) or [build the simple version](../first-workflow/).
