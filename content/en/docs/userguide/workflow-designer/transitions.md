---
title: "Decide where a case can go"
linkTitle: "Transitions"
description: "Give handlers clear actions and check which status each action leads to."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Transitions", "Reopening cases", "Case closure"]
preview_image: routes.png
weight: 6
group: 1
---

## Read the table from left to right

Open **Structure → Transitions**. Find rows where **From** matches the current case status. **Name** is the action, **To** is the result and **Dialog** shows what the user will see along the way.

![Six transitions with a dialog on the Reject row](routes.png "In the extended workflow, New has two possible paths. Only Reject asks for a reason.")

Check the source status whenever two actions share a name. *Plan action* from *New* could ask for information even if *Plan action* from *In review* does not. Each row has its own settings.

## Let a handler reopen a case {#reopen}

A follow-up inspection finds that the handrail is still loose. Give the handler a way to resume work.

1. Choose **Create transition** and enter *Reopen* under **Transition name**.
2. Set **From status** to *Closed* and **To status** to *In review*.
3. Leave **Dialog** empty or [add a dialog](../dialogs/) to ask why the case is being reopened.
4. Select **Save changes** in the side panel. If building a new workflow, also save at the top.

In **Diagram**, look for an arrow back to *In review*. This gives no way back from *Rejected*. Add a separate transition from that status if handlers should also be able to reconsider rejected reports.

## Check special cases

- A transition can lead back to the same status, for example to record a fresh assessment without moving the case forward.
- A status in the **Closed** or **Deleted** group cannot lead directly to **In action process**. Reopen the case into a working status before planning an action.
- After changing **From status**, check **To status** and any action link again.

To change an existing transition, use the pencil on the correct row. To find a deactivated transition, choose **All**. [Check connections in the diagram](../diagram/).
