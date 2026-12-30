---
title: "Create and maintain a custom permission"
linkTitle: "Custom permissions"
description: "Name the role, choose where it is visible and check existing uses before changing its status."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Permissions","Custom permissions","Administration"]
preview_image: "new-role.png"
weight: 2
group: 0
---

## Create Monthly reports {#create}

1. Open [Permissions](https://qmplus.app/module/admin/user-management/permissions), select **Custom permissions** and choose **Create**.
2. Enter *Monthly reports* in **Permission name**. If several languages are selected, use the flag to enter the other names. For Norwegian, use *Månedsrapporter*.
3. Under **Department and Visibility**, choose the department. Use the selector beside it to include only this department or this department and its children.
4. Choose **Create New Permission** and search for the role under **Active**.

![New permission panel with a name and separate visibility and department controls](new-role.png "The small selector beside the department controls whether child departments are included.")

## Put the role to use {#use}

Creating a role makes it available for assignment. Add it to the [Report reader type](../../user-types/permissions/) or [an individual profile](../../users/access/#direct). Then select the same role in the permission settings of the content that needs it, such as a form. Check the assignments and the content separately.

To control access to deviations, [set the role on a form and give it to a team](../restrict-deviations/). The form and new reports have separate settings.

![Custom permissions list with the Monthly reports role and Info icon](custom.png "Open the row to edit it. Use the Info icon to inspect references without editing.")

## Rename or retire the role {#status}

Select the row, update its name or visibility and choose **Edit Permission**. Before retiring a role, [check where it is used](../associations/). **Deactivate** stops new assignments to items. Existing items that use the role remain restricted. To restore it, select **Inactive**, locate the role and choose **Activate**.
