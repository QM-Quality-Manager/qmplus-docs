---
title: "Troubleshoot a workflow"
linkTitle: "Troubleshooting"
description: "Start with the symptom you can see. Check the settings in order before changing the workflow."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Troubleshooting", "Transitions", "Notifications"]
preview_image: inspect-route.png
weight: 15
group: 3
---

## Tabs or choices are missing

**I only see General.** Select **Case type**. On a new workflow, **Structure** and **Diagram** appear after you choose a type. **Templates** appears for documents.

**I cannot choose a close status.** Open **Structure → Statuses**. At least one status needs the **Closed** group. Naming a status *Closed* does not help if it belongs to **In progress**.

**Transitions and dialogs are unavailable.** Check **General → Disable transitions checking**. Turning it on allows free movement between statuses. Leave it off for a controlled process. Create at least one status before adding a transition in the diagram.

**My workflow is missing from the form type.** Check that it is saved, active and of type **Message**. If the type is wrong, create a workflow with the right type. [Check the connection](../use/).

## The case takes an unexpected path

**The case skips New.** Check the start status and **Early case handling → Automatic transition (optional)**. If the status is correct but the handler is unexpected, check early handling and assignment rules.

**An action is missing.** Find the case’s current status. Under **Structure → Transitions → All**, look for an active row with that exact source status. Check the destination and **Diagram → Show inactive**. If only one person lacks the action, compare their role on this case with that of a person who can use it.

**No dialog appears.** Check the **Dialog** column on the relevant row. Several rows can share a transition name. [Attach the dialog](../dialogs/) and save the transition.

**I cannot select Action pending as the destination.** Check that this is a message workflow with transition checking enabled and the destination is in **In action process**. From **Closed** or **Deleted**, first return the case to a working status.

## Closure and notifications

**I cannot close a case.** Look for open actions and unfinished tasks. Compare them with the requirements under **General → Transition Behavior**. Finish the work or establish what remains outstanding. Also check required dialog fields.

**Closing an action closed the message.** Open the transition that created the action. Check **Linked message**. For a separate final check, see [Keep as reference only](../linked-workflows/).

**No email arrived.** Check the [event, recipient and channel](../notifications/), then the email switch in **General**. For a reminder, check the deadline, frequency and time in **Case settings** instead.

## Changes appear to be missing

**I saved but cannot find the workflow.** Did you save in the panel or at the top? A new workflow must be saved at the top. Look for **Workflow saved** and select **All** in the list.

**I chose Back but the change remained.** In an existing workflow, the panel may already have saved the item. Reopen the correct row, correct the value and save the item again.

**A name is missing in one language.** Select that language in the designer, complete the workflow or item name and save in the appropriate place. [How languages and saving work](../workspace/).
