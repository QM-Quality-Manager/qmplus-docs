---
title: "Edit, deactivate or delete a calendar"
linkTitle: "Edit and manage status"
description: "Update shared settings, bring an inactive calendar back or remove a calendar and its activities."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Calendars","Activity plan","Administration"]
preview_image: "edit.png"
weight: 5
group: 1
---

## Edit a shared calendar {#edit}

In [Admin → Calendars](https://qmplus.app/module/admin/calendar), find the right row and choose the pencil. Change the name, description, color, department or [visibility](../visibility/). Choose **Save changes** and reopen the row to check the result.

![A saved calendar with its department, visibility and Delete calendar control](edit.png "A saved calendar has a Delete calendar action below Visibility. Use the pencil for changes to the calendar itself.")

If the pencil and power button are missing, check the owning department. The list shows these controls for calendars in the department hierarchy you manage. If the panel fails to load, check [Activity plan (ID 15)](../../../references/permissions/#role-15) as well as [Activity administrator (ID 66)](../../../references/permissions/#role-66).

## Deactivate or reactivate {#status}

Use deactivation to take a shared calendar out of the active list while keeping its activities. For a change that affects only you, use the [switch in Activity plan](../plan/#show).

1. In **Active**, locate the calendar and check the department. Hover over the power button to confirm **Deactivate**.
2. Choose the button once. The status changes immediately. Look under **Inactive** to verify the result.
3. To bring the calendar back, choose **Activate** on its row under **Inactive**. Check **Active** again.

![Inactive tab showing the Activate action for Autumn review](inactive.png "Use Activate to bring back an existing calendar without creating a duplicate.")

Deactivation changes the calendar’s status. If a planned inspection is cancelled, check the activity and its notifications separately.

## Delete a calendar and its activities {#delete}

> **Deletion also removes the activities attached to this calendar.** Check the scheduled work in Activity plan first. If you need to keep it, deactivate the calendar.

1. From **Admin → Calendars**, choose the pencil and then **Delete calendar**.
2. Read the name in the confirmation. Choose **Cancel** to leave the calendar unchanged.
3. To proceed, type the displayed name exactly, including capital letters and spaces. Choose **Delete** and check the list under **All**.

![Delete Calendar confirmation with Safety rounds and the disabled Delete button](remove.png "In this example, the confirmation requires Safety rounds. The name must match the one displayed in the dialog.")
