---
title: "Set the start, closure and handling rules"
linkTitle: "General settings"
description: "Use General to control what happens when someone registers, shares or closes a case."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Case handling", "Early case handling", "Case sharing"]
preview_image: lifecycle.png
weight: 4
group: 0
---

## Set the start and close statuses

Open **General → Case Lifecycle**. Set **Start case status** to *New* and **Close case status** to *Closed*. When both *Closed* and *Rejected* are possible outcomes, check which one is selected as the close status.

![Case Lifecycle with New and Closed selected and early handling off](lifecycle.png "This case stays in New until someone chooses a transition.")

When **Re-open case status** appears, it applies to automatic reopening after data changes. For manual reopening, [create a transition](../transitions/#reopen).

## Start handling automatically

If you use rules that assign new cases on registration, turn on **Early case handling**. Decide whether to retain the start status or choose an **Automatic transition (optional)**.

The list offers transitions from the start status. If you change that status, select the automatic transition again. With early handling switched off, early handling rules do not run.

**Use user type for closest case handler** applies when the system selects the nearest handler. A user type needs one of the recipient roles listed under the setting. If the list is empty, check the roles on your user types.

## Decide what people can share

![Case sharing table with Available, Preselected and Default access columns](sharing.png "A component can be available for sharing without being preselected.")

1. Under **Case sharing**, mark which components are **Available** to share.
2. Use **Preselected** for the usual selection. Set **Default access** where the control is available.
3. Decide what happens to shares on closure or deletion. Changing defaults for new recipients leaves existing shares intact.

## Control how cases move

![Transition Behavior options for validation, actions, tasks, email and assignment](behavior.png "Check each setting separately. Actions and tasks can have different closure requirements.")

- **Disable transitions checking** allows free movement between statuses. Leave this off to use specific transitions and dialogs.
- **Require linked actions to be closed** prevents closure while a linked action is open.
- **Require tasks to be finished** checks unfinished tasks. Canceled tasks do not prevent closure.
- **Allow transition when creating the first task** lets a user move the case from the start status when creating its first task.
- Check the switches for suppressing transition emails and skipping case handler assignment. Both can affect what happens at registration.

## Choose how the case board opens a case

![Case Board with the option to open cases directly](board.png "Enable direct opening to take the user straight to the case page.")

Select **Save changes** at the top. Reopen the workflow to verify the start, close and automatic transition settings. [Test with a new report](../use/).
