---
title: "Create a shared dashboard"
linkTitle: "Create a dashboard"
description: "Open a saved user type, name the dashboard and choose which departments should see it."
date: 2026-12-29
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
tags: ["User type dashboards","Departments","Dashboards"]
preview_image: "new.png"
weight: 1
group: 0
---

## Open the right user type {#type}

1. Go to **Admin → Users & Departments → [Manage User Types](https://qmplus.app/module/admin/user-management/usertypes)**.
2. Open *Safety coordinator* or the type your team uses. If you are [creating a user type](../../user-types/create/), save it and reopen it first.
3. Choose **Dashboards**. Check the names above the grid. If the dashboard already exists, select its tab to [edit the layout](../layout/).

![User type editor showing the shared Safety follow-up dashboard](start.png "The Dashboards tab belongs to the selected user type. Use the plus sign beside the dashboard name.")

## Name the new dashboard {#name}

If you see **No dashboards**, use **+** above the empty area. The same button adds another dashboard when tabs already exist.

![Empty dashboard area with a plus button in the top left and Enable editing on the right](empty.png "Choose + at the top left. You can name the dashboard before adding any components.")

In **New dashboard**, enter *Safety follow-up* under **Dashboard name**. This dialog takes one name in the current language. Choose **Create** once. QM+ saves a two-column dashboard immediately. You can now configure it separately from the user type.

![New dashboard dialog with the example name](new.png "Use a name people can recognize in the dashboard selector.")

## Choose the department {#visibility}

Select the new tab, then **Enable editing → Configure**. Check **Name** and **Department and Visibility**. Select the department and use the icon beside it to choose the scope. For a local pilot, select the department alone. Include children if coordinators there should use the same dashboard.

Choose gradient or solid high contrast title bars. Turn on **Open documents in preview modal** if readers should be able to close a document and return to the same grid. Select **Save changes**.

![Configuration with department, title colors and document preview](configure.png "The department controls where the dashboard appears. Each component still uses the viewer’s access.")

## If the controls are missing {#access}

Check [Admin (14)](../../../references/permissions/#role-14) and [User types (3)](../../../references/permissions/#role-3) for the path to the editor. [Create (120)](../../../references/permissions/#role-120) and [Update (121)](../../../references/permissions/#role-121) cover different actions. A reader needs [Dashboard (123)](../../../references/permissions/#role-123) to open the dashboard menu.
