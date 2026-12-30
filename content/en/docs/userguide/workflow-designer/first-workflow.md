---
title: "Build your first workflow"
linkTitle: "Your first workflow"
description: "Create Deviation handling with three statuses and two transitions. Check that a new report can reach Closed."
date: 2026-12-28
lastmod: "2026-12-30"
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Getting started", "Messages", "Statuses", "Transitions"]
preview_image: transition.png
weight: 3
group: 0
search_terms: ["Create a workflow", "How to create a workflow", "Build a workflow"]
tutorial: true
audience: "admin"
---

Start with a new workflow for practice. Use the example name below or add your initials if it already exists. You will check the route in the diagram. You can finish without connecting a form or registering a case.

## 1. Name the workflow and choose its type

Choose **Admin → Workflows & Rules → Workflows → Create**. Enter *Deviation handling* as the workflow title. Select **Message** under **Case type**.

![Deviation handling with Message selected as the case type](type.png "Choose Message to make the workflow available to a form type.")

> You cannot change the case type after creating the workflow. Leave the start and close selections empty while you create the statuses in the next step.

## 2. Add three statuses

Select **Structure → Statuses → Create status**. Enter the **Status name** and **Status group** from the first row. Choose a color and optionally add a description. Select **Save changes** in the side panel. Repeat for the next two rows.

| Status name | Status group | Meaning |
| --- | --- | --- |
| New | Open | The report has arrived |
| In review | In progress | Someone is investigating |
| Closed | Closed | The work is complete |

![New status panel with New in the Open group](status.png "The name is what the handler sees. The group identifies the kind of status.")

## 3. Connect the statuses

Go to **Structure → Transitions → Create transition**. Create each row below. Leave **Dialog** empty. Select **Save changes** in the side panel for each row.

| Transition name | From status | To status |
| --- | --- | --- |
| Start review | New | In review |
| Close case | In review | Closed |

![Start review transition from New to In review](transition.png "From status determines where the action is available. To status determines the result.")

## 4. Check and save

1. Open **General**. Check that **Start case status** is *New* and **Close case status** is *Closed*.
2. Leave **Early case handling** and **Disable transitions checking** switched off for this example.
3. Open **Diagram**. Trace the arrow from *New* to *In review*, then to *Closed*. If an arrow is missing, check **From status** and **To status** in **Structure**.
4. Select **Save changes** at the top. Reopen the workflow and check that **Structure** shows three statuses and two transitions.

**Result.** A new report has one path forward. It must reach *In review* before the handler can use *Close case*.

**Try it again.** Start at *Closed* and follow the arrows backwards. Which transition is the only way in? You should find *Close case* from *In review*. See the [glossary](../glossary/) or [how rules affect who handles the report](../../../explanation/workflow-and-rules/).

[Use the workflow on a form type](../use/) or [add rejection with a reason](../dialogs/). Later screenshots show the extended workflow.
