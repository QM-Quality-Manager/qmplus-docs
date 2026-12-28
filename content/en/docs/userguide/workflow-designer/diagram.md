---
title: "Read and edit the workflow diagram"
linkTitle: "The diagram"
description: "Follow arrows, inspect one status at a time and find missing paths before anyone uses the workflow."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Workflow diagram", "Statuses", "Transitions"]
preview_image: graph.png
weight: 8
group: 1
---

## Find the tools

Open **Diagram**. For an empty workflow, choose **Create status**. For a larger one, use **Fit workflow** to bring the whole process into view.

![Diagram toolbar with creation controls, zoom, legend and Show inactive](toolbar.png "Hover over an icon for its label. The first three create a status, a transition or a dialog.")

Choose **Show inactive** when looking for older items. This only changes the view. Use **Structure** to reactivate an item.

## Inspect a status

Select the *In review* box. In the extended workflow the details panel shows two incoming and two outgoing transitions. *Start review* and *Reopen* lead in. *Close case* and *Plan action* lead out.

![Selected In review status with two incoming and two outgoing transitions](inspect.png "If a working status has no outgoing transitions, check how the case is supposed to move on.")

Choose **Edit status** to change the name, group or color.

## Inspect a transition

Select the *Reject* arrow. Verify the route *New → Rejected* and the dialog *Reason for rejection*. Choose **Edit transition** if either is wrong.

![Reject details with its route and linked dialog](inspect-route.png "Check the direction and the dialog. Two arrows can have the same name.")

## Walk through the diagram

Trace one case at a time from the start. Look for a path to closure, a path to rejection and a route back from closure if you support reopening. Check for alternate routes that skip a reason you need to collect.

Changes you make in the diagram appear in **Structure**. [Check what saves in the panel](../workspace/) before editing a workflow already in use.
