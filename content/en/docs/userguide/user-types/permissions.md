---
title: "Choose shared permissions and dashboards"
linkTitle: "Shared permissions"
description: "Add a role to the type, check who inherits it and see how dashboard changes are saved."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["User types","Dashboards","Administration"]
preview_image: "new-type.png"
weight: 2
group: 1
---

[Look up system permissions](../../../references/permissions/) before you [assign a role to a user type](../../permissions/assign/). Some roles require the QM+ team to [enable a module for your organization](../../permissions/assign/#modules).

## Add Monthly reports {#roles}

1. Open *Report reader* in [User Types](https://qmplus.app/module/admin/user-management/usertypes). On **Overview**, scroll down to **Permissions** and choose **Configure permissions**.
2. Search for *Monthly reports*. Check whether the role is a system permission or a custom permission. If the custom role is missing, [check its status and department](../../permissions/custom/).
3. Select the role. Check the selection count and choose **Save** in the picker. Review the roles on the type and save the user type itself.
4. Open [role associations](../../permissions/associations/) for *Monthly reports*. Look for *Report reader* under **User types** and Sam under **Users** once the type is assigned.

## When only one person needs a change {#individual}

A change to the shared type affects everyone who uses it. If Alex needs an extra role that other readers should not receive, [assign it directly on Alex’s profile](../../users/access/#direct).

## Configure dashboards after saving {#dashboards}

Reopen a saved type to see **Dashboards**. Choose the dashboard to work on. Save dashboard and component settings in their own editors. Moving or resizing components saves the layout automatically. To save changes to the user type itself, return to **Overview** or **Fine-grained permissions**.

[Build a shared dashboard](../../user-type-dashboards/) or [compare all 21 components](../../user-type-dashboards/components/).
