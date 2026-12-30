---
title: "Build an employee dashboard for daily work"
linkTitle: "Employee dashboard"
description: "Give employees one place to report an issue, find their own tasks and open this week’s activities. Check the same layout with two people."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["User type dashboards", "Employee", "My cases", "Activities", "Message forms"]
search_terms: ["staff dashboard", "participant", "report a hazard", "my tasks", "weekly plan"]
preview_image: "employee.png"
audience: "admin"
tutorial: true
weight: 12
group: 3
---

Alex notices a loose handrail. From the same dashboard Alex can report the problem, find the follow-up task and open Wednesday’s stair inspection. Build *My working day* once for the *Employee* user type. Each employee gets their own tasks and activities.

![My working day with three reporting buttons, the Loose handrail task and Wednesday’s inspection](employee.png "The task has a deadline of 16 December. The inspection below is a separate calendar activity.")

## Create My working day {#create}

1. In **Admin → Users & Departments**, open [User Types](https://qmplus.app/module/admin/user-management/usertypes). Open *Employee* or the equivalent type your staff use. If you need a [new type](../../user-types/create/), save it and reopen it first.
2. Select **Dashboards**. Check the existing tabs to avoid creating a duplicate. Select **+**, enter *My working day* under **Dashboard name** and choose **Create**. QM+ saves the dashboard immediately.
3. Select **Enable editing → Configure**. Under **Department and Visibility**, select the department. Include its children if they use the same layout. Choose **Save changes**. Keep the two columns.
4. Check that employees have [Dashboards (123)](../../../references/permissions/#role-123). If you want them to start in this section, choose **Dashboards** as the type’s **Default starting page** and save the type. Readers can still select another dashboard.

## Give employees a way to report an issue {#report}

Choose **Add component → Create message → Add**. Enter *Report an issue* under **Component name**. Choose **Buttons** under **Render mode** and select **Save component**. If your organisation has many forms, try **List** so employees can search.

Open *Report a hazard* or your own [health and safety form](../../incident-forms/health-safety-deviation/). Check that the first question is the one you expect. You can leave without submitting. The heading labels the whole component. To change which forms appear, check publication, department and [available forms for the user type](../../user-types/filters/#cases).

## Separate tasks from submitted reports {#tasks}

1. Choose **Add component → My cases → Add**. Call it *My follow-up*.
2. Keep **My tasks** and **Open messages I reported**. Clear the other tabs for this example.
3. Under **My tasks → Participant roles**, select **Participant**. Turn on **Hide completed tasks**. Choose **Save component**.

![My cases settings with Participant selected and completed tasks hidden](employee-options.png "Choose a role that matches the assignment. Leaving all roles clear gives an empty task list.")

A report Alex submitted can appear under **Open messages I reported** even when Sam has the repair task. Alex sees the task under **My tasks** when Alex is a participant on it. If employees also handle cases, [compare the other task roles](../cases/#mine) before adding them.

## Put this week below the two cards {#layout}

Choose **Add component → My activities → Add**, name it *This week* and save. Use the separate activity component so the week remains visible while Alex switches between tasks and reports.

Drag the lower-right corners to make *Report an issue* and *My follow-up* one column wide. Use the dotted handles at the top left to move them side by side. Stretch *This week* across both columns underneath. Give the task enough height to show its deadline. QM+ saves layout changes as you go. Choose **Disable editing**.

## Test with Alex and Sam {#test}

With *Employee* active in the right department, open [Dashboard](https://qmplus.app/module/dashboard) and **Select a dashboard → My working day**. Look for the **User type** badge.

- **Alex** should see the open report, the task where Alex is a participant and the assigned inspection. Use the arrows in *This week* to find the inspection date. Choose **Today** to return.
- **Sam** should see the same layout. If only Alex is assigned to the task, it should be absent from Sam’s participant list. Compare a task Sam knows is assigned to Sam.
- **If the whole dashboard is missing**, [check the active type, department and visibility](../maintain/#check). If just the inspection is missing, check the date and participants on that occurrence.

For a manager who needs to see missed deadlines and department progress, [build the team leader dashboard](../leader/).

**Next exercise** — [Add required reading to My working day](../../reading-lists/employee/) and verify a confirmation as Alex.
