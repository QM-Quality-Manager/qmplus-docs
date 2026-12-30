---
title: "Build a team leader dashboard for department oversight"
linkTitle: "Team leader dashboard"
description: "Build a meeting view for overdue cases, escalated messages and incomplete activities. Find the person and assignment that need follow-up."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["User type dashboards", "Team leader", "Department", "Overdue cases", "Escalations", "Activity report"]
search_terms: ["manager dashboard", "leadership", "deadlines", "oversight", "completion rate", "weekly meeting"]
preview_image: "leader.png"
audience: "admin"
tutorial: true
weight: 13
group: 3
---

It’s 15 December. At the morning meeting the team leader needs to know which cases are late, which messages were escalated and who still needs to complete the stair inspection. Build *Department overview* to answer all three questions.

![Department overview with an overdue handrail case, an escalated message and one of two inspections complete](leader.png "Read the deadline in the top row. Use the two lower panels to investigate escalations and missing responses separately.")

## Start with the leader’s user type {#create}

1. In **Admin → Users & Departments → [User Types](https://qmplus.app/module/admin/user-management/usertypes)**, open *Team leader* or your equivalent [saved type](../../user-types/create/). Select **Dashboards**.
2. Choose **+**, enter *Department overview* under **Dashboard name** and select **Create**. Select **Enable editing → Configure**. Set **Department and Visibility** for the leaders who need this dashboard. Save changes and keep two columns.
3. Check [dashboard access](../create/#access) and identify one case and one activity the leader can already open. Use those records to check the results later.

Dashboard visibility determines who gets the layout. Each component uses its own department scope and the reader’s access. For this example, **Overdue cases** uses the current department. **Escalated Cases** also checks its subdepartments. Compare individual cases before combining any figures.

## Put deadlines first {#deadlines}

Choose **Add component → Department info → Add**. Enter *Deadlines* under **Component name**. Keep **Overdue cases** and **Department cases**, then choose **Save component**. Give this table both columns so the deadline stays visible.

Select **Overdue cases → Messages** and find *Loose handrail*. It was due on 13 December and is still open. Open the case and check the handler and the next step. Switch to **Department cases** to look for an open message whose deadline is still ahead. Switch the case type to **Actions** to review corrective work separately.

## Check escalations from the past week {#escalations}

1. Choose **Add component → Escalated Cases → Add** and name it *Escalated messages*.
2. Set **Case type** to **Message**. Under **Period**, choose **Updated on → Last… → 7 days**. This includes today. Choose **Save component**.
3. Open an entry to check why it was escalated. Compare its case number and due date with *Deadlines*. An escalated case can still be within its deadline, and the same case can occur in both lists.

![Escalated Cases settings for messages updated in the last seven days](escalated-options.png "The period filters Updated on. Widen it when investigating an older escalation. Check the case history for the escalation date.")

## Find the missing inspection {#activities}

Choose **Add component → Activity Report → Add**. Name it *Activity follow-up*, choose a title colour and save. Use the bottom-right corners to make the two new components one column wide. Drag the dotted handles to put them side by side below *Deadlines*. Select **Disable editing**.

In *Weekly stair inspection*, **1/2 completed** on 15 December means one of two expected responses is recorded. Open the available report for that activity. To find the missing entry, go to [Status Activities → By Activity](../../activity-follow-up/status-activities/#entry), expand the inspection and compare each person on **15 December**.

In this example, both people completed 8 December. Across both dates the result is **3/4 (75%)**. On 15 December alone it is **1/2 (50%)**. Follow up the single missing response after checking whether its deadline has passed.

## Run a short meeting test {#test}

With *Team leader* active in the intended department, open [Dashboard](https://qmplus.app/module/dashboard) and choose **Select a dashboard → Department overview** with the **User type** badge.

| Ask the leader to find | If the result is unexpected |
| --- | --- |
| The handler of the overdue handrail case | Check the selected case type, department, status and deadline. Open the same record in the [archive](../../case-handling/archive/) to check access. |
| A specific escalated message | Check the update period and whether the message belongs to a subdepartment. |
| The one missing inspection | Compare the occurrence date, participants and department. Clear any person filter in the status report. |

For employees who only need to follow up their own work, [build My working day](../employee/).

For mandatory reading, use [Reading status to follow up the team](../../reading-lists/leader/). The Reading lists component shows the reader’s own assignments.
