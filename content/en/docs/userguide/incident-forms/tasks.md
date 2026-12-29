---
title: "Add tasks when a report is submitted"
linkTitle: "Add tasks when a report is submitted"
description: "Create a checklist for the handler and add a repair task only when the teacher selects Stairs."
weight: 5
group: 1
tags: ["Build an incident form", "Task Templates", "Build the template"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Task Templates in QM+](https://qmplus.app/module/admin/forms-hub/task-templates).

## Build the template {#steps}

![Task template editor with department, case fields and tasks](screen-new-task.png "Use the department selector to set the scope. Add the work itself under Tasks.")

1. Under **Task Templates**, choose **Create**. Name it *Inspect building*, choose the department and include the intended schools. Select the message entity type and workflow if you want to limit the template to those cases.
2. Add a case field for *Inspection date* if the handler should record that value. Choose **Add task** and name the first task *Inspect location*. Leave its category filter open to all.
3. Add *Check handrail fixings*. Configure the task’s categories to include *Stairs*. Save the task, put it after the inspection and save the template.
4. Open the form’s **Overview**, choose the task template and save. Use two new test reports with different locations. Only *Stairs* should generate both tasks. Registration can send notifications, so use test recipients.

## Check the result {#check}

If the template is missing, compare the department, visibility, entity type and workflow. An extra case field stores an answer. It will not appear as a task to tick off.
