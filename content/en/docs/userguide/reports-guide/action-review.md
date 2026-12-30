---
title: "Bring the right repairs to a review meeting"
linkTitle: "Prepare a repair review"
description: "Choose the repairs for a meeting, check which tasks are still open and leave with a named owner for each next step."
weight: 4
group: 0
tags: ["Reports and status", "Actions", "Action revisions", "Timeline", "Corrective actions"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
preview_image: "select-repairs.png"
audience: "user"
tutorial: true
---

At the next school safety meeting you need an update on the stair handrail and the emergency exit. One repair was registered last month. A report covering only this month could miss it even though the work is due now.

## Decide what belongs in the review {#steps}

Open [Revisions → Actions](https://qmplus.app/module/revision/action). Search for an existing review of the same repairs. Open it if it covers the meeting. To start a new one, choose **Create Action Revision**.

![Action revisions list with search, filters and Create Action Revision](screen-action-review.png "Use the review list to find a meeting’s existing selection. Find individual repairs under Archive → Actions.")

Enter *North School repairs* and describe the decision you need. Check the **Department** and **Visibility**. Leave **Form** empty if the repairs came from different forms. Choosing a form limits the selection.

| Question for the meeting | Action Selection Mode |
| --- | --- |
| What happened to these two repairs, regardless of when they were registered? | **Select Individual Actions** |
| Which actions were registered in December? | **Select by Date Period**, with 1–31 December as the period |

The period uses the **registration date of the action**. A repair registered in November and due in December belongs in the first review if you select it explicitly.

## Select the two repairs {#select}

1. Look up the action references in [Archive → Actions](https://qmplus.app/module/case/action). Use the repair numbers even if the original [message](../../case-handling/archive/) has a different number.
2. In **Action Selection Mode**, choose **Select Individual Actions → Select Actions**. Use the search field or the funnel if the list is long.
3. Tick **201** for the handrail and **204** for the exit in this example. Check the selected titles at the top and the count on **Attach 2 tasks** before confirming.

![Selection panel showing action 201 for the handrail and 204 for the emergency exit checked](select-repairs.png "Check both IDs. A similar description may belong to a different building.")

## Check the draft and save {#save}

1. Check **Selected Actions** in the draft. If you need to change the selection, make sure the complete list is present when you return from the panel. Selecting a new set can replace the earlier selection.
2. Choose **Create Action Revision** at the top to save. If a language flag is highlighted, supply the missing title in that language. If you prefer a period instead, remove individual selections first. Existing action IDs take precedence over a date range.

![Selected Actions in the draft lists both repairs before the revision is created](selected-repairs.png "Attaching the rows fills the draft. The review is saved with Create Action Revision.")

## Run the meeting {#check}

Open **Timeline** on the saved review. If the tab is missing, check that the revision has been created and reopen it from the list. Start with **Clear all** if previous timeline filters hide work. Use **Action Status** for open repairs, then **Task State** or **Participant** to narrow the outstanding work. Compare the planned dates with the meeting date.

For each repair, agree on the evidence you still need, the owner and the next date. For example, “Facilities will attach a photo of both handrail brackets by Friday. The caretaker will check the exit on Thursday.”

**A repair is missing.** Check the selected numbers, form and department, then the registration period if applicable. An empty timeline can also mean no tasks match the current filters. Open the [action itself](../../case-handling/actions/) to confirm its status. Creating a review does not complete the repair.

If **Revisions → Actions** is missing, ask an administrator to check [Revisions](../../../references/permissions/#role-237) and [Revisions Action](../../../references/permissions/#role-240).
