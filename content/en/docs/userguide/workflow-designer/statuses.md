---
title: "Create and maintain statuses"
linkTitle: "Statuses and groups"
description: "Distinguish a status name from its group and its role at the start or end of a case."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Statuses", "Status groups", "Case closure"]
preview_image: statuses.png
weight: 5
group: 1
---

## Give rejected reports their own status

In the [simple workflow](../first-workflow/), every case ends in *Closed*. Add *Rejected* to distinguish duplicates from reports where the work was completed.

1. Open **Structure → Statuses → Create status**.
2. Enter *Rejected* under **Status name** and select **Closed** under **Status group**.
3. Choose a color. For **Description**, try *The report concerns a case already on file*.
4. Select **Save changes** in the panel. Check that *Closed* is still the close status in **General**.
5. [Create the Reject transition](../dialogs/) so handlers can reach the new status from *New*.

![Status table with New, In review, Closed, Rejected and Action pending](statuses.png "Closed and Rejected share a type. Action pending is used later when you link a separate action workflow.")

## Choose a group by meaning

| Status group | When to use it |
| --- | --- |
| Open | A new case ready for handling |
| Unprocessed | A report awaiting assessment |
| In progress | Work is under way, such as Inspection scheduled |
| In action process | The report needs a separate action |
| Closed | A finished case, whether Closed or Rejected |
| Deleted | A status representing case deletion |

**In action process** is available for messages with transition checking enabled. [Link an action](../linked-workflows/) when you use it as a transition destination.

## Check the automatic choices

The first **Open** status becomes the start status if none is set. The first **Closed** status becomes the close status on the same basis. Change these in **General**. The start list shows active statuses and the close list shows statuses in the **Closed** group.

## Edit or deactivate a status

Use the pencil on a row to change the name, group, description or color. Use the language selector for multilingual names. Complete the name in each selected language.

Use the power icon to deactivate the status. Find it again with **Inactive** or **All**. Check connected transitions in **Diagram → Show inactive** and review the start and close choices. Deactivating a status does not move cases to a replacement status.
