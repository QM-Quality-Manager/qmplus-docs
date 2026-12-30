---
title: "Connect a message to an action"
linkTitle: "Linked workflows"
description: "Create a separate repair action and decide whether the report closes automatically or after a final check."
date: 2026-12-28
lastmod: "2026-12-30"
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Actions", "Messages", "Linked workflows"]
preview_image: linked.png
weight: 12
group: 2
search_terms: ["Link two workflows", "Linked workflow"]
---

## Find an action workflow

An action can have its own owner, due date and status. In the example the school handles the report while the facilities team takes responsibility for the repair. Find an active **Action** workflow and check its initial status. The example uses *Tiltak* (Action) and *Nytt tiltak* (New action), names configured in Norwegian in the demo.

## Create the transition that starts the action

1. Open the *Deviation handling* message workflow. Choose **Structure → Statuses → Create status**. Name it *Action pending*, select **In action process** and save in the panel.
2. Choose **Transitions → Create transition**. Name it *Plan action*. Select *In review* as the source and *Action pending* as the destination.
3. Decide what should happen to the **Linked message** when the action closes.
4. Under **Related workflow**, choose **Workflow** and **Start status**. Save the transition.

![Keep as reference only selected for the linked message](linked.png "Here the school makes its own decision about when the report is complete.")

| Choice | When the action closes |
| --- | --- |
| Close the linked message | The message also closes. This is the default. |
| Keep as reference only | The link remains and the message stays open. |

![Related workflow Tiltak with its start status Nytt tiltak](related.png "This start status belongs to the new action. The message has its own status.")

## Allow a final check before closing

For the example, select **Keep as reference only**. Add *Action completed* from *Action pending* to *Closed* in the message workflow. To prevent closure while linked actions are open, select **General → Require linked actions to be closed**. Save the workflow.

**Check.** Use *Plan action* on a test report. Check that the new action starts in *Nytt tiltak*. When the repair is finished and the action closes, the school should still be able to inspect the work and select *Action completed*.

## Link a hearing or audit to a document {#documents}

Open the document workflow and go to **General → Associated Workflows**. Turn on the relevant link, choose a **Hearing** or **Audit** workflow and save. Also check **Show New hearing** or **Show New audit** under **Document Actions**.

![Associated workflows with separate selectors for hearing and audit](associated.png "Hearings and audits can have separate workflows. Check that you picked the intended type.")
