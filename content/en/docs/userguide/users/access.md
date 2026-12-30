---
title: "Assign a user type or a direct permission"
linkTitle: "Types and permissions"
description: "Pair a department with a user type, then check whether this person needs a separate permission."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
tags: ["Users","Permissions","Administration"]
preview_image: "assign.png"
weight: 3
group: 0
search_terms: ["Assign a user type", "Change user type"]
---

[Look up system permissions](../../../references/permissions/) before you [assign a role to one user](../../permissions/assign/). Some roles require the QM+ team to [enable a module for your organization](../../permissions/assign/#modules).

## Give Sam a role in one department {#assign}

1. Open Sam’s profile in [Users](https://qmplus.app/module/admin/user-management/users) and choose **Types & Permissions**.
2. Under **Assign types**, choose **Add department**. If there is already an empty row, complete it first.
3. Choose the department and select *Report reader* as the user type. Use another row for a second assignment. A type already used in that department may be absent from the choices.
4. Choose **Save**. Reopen the profile and check the department and user type together.

![Assign types with department and user type controls](assign.png "Each row links a user type to a department. Check both fields.")

If an assignment is read-only, check whether it comes from an external directory or falls outside the [types you can assign](../../user-types/filters/#assignable). If choices failed to load, use **Retry**.

## Give one person an additional permission {#direct}

Suppose *Alex Example* needs *Monthly reports* without the other settings in *Report reader*. Open Alex’s profile, go to **Types & Permissions** and scroll to **Permissions**. Choose **Configure permissions**, search for the role and select it. Save the selection, check any department settings shown for the role, then save the profile.

Open [role associations](../../permissions/associations/) to compare the two accounts. Sam should appear through the user type and Alex through a direct assignment. Removing a direct assignment can leave the same role available through a user type.

[Why can one person have different menus in two departments?](../../../explanation/user-types/)
