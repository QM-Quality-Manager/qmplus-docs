---
title: "Check, copy or remove a shared dashboard"
linkTitle: "Check and maintain"
description: "Test the shared view with the intended user type and department. Know which dashboard a change affects."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["User type dashboards","User types","Dashboards"]
preview_image: "actions.png"
weight: 11
group: 2
---

## Check as a reader {#check}

1. Disable editing. In the intended department, use the relevant user type and open [Dashboard](https://qmplus.app/module/dashboard).
2. Open **Select a dashboard**. Choose *Safety follow-up* with the **User type** badge. A shared dashboard is read-only here.
3. Look up a known case. Check **My activities** against the reader’s own week. Another coordinator can see different records in the same layout.

| Symptom | First check |
| --- | --- |
| Dashboard missing | Active user type, department, dashboard visibility and [menu access](../create/#access). |
| One component missing | Its department visibility and whether the corresponding module is enabled. |
| Component visible but empty | Personal assignments, date range, filters and access to a known record. |
| No editing controls | Return to the saved user type’s **Dashboards** tab. For your own layout, use [private dashboards](../../private-dashboards/). |

## Copy before a redesign {#copy}

In the user type editor, select the dashboard tab. Open **… → Duplicate**. QM+ creates a copy. Select that copy, enable editing, use **Configure** to rename it and check its department. Save, adjust the copy and check it in the selector. The copy belongs to the same user type.

![Dashboard actions with Duplicate and Delete beside the selected tab](actions.png "The menu applies to the selected dashboard. Check its name before choosing an action.")

## Remove the right item {#delete}

To remove one component, use its bin in edit mode. To remove an entire shared dashboard, select its tab, choose **… → Delete** and check the name before confirming. This affects everyone using that dashboard. The source cases and documents remain.

The user type actions menu requires the create, update and [delete (122)](../../../references/permissions/#role-122) permissions together.
