---
title: "Trace a permission to its source"
linkTitle: "Role associations"
description: "Read direct and inherited assignments, then check references in forms, workflows and departments."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Permissions","Role associations","Administration"]
preview_image: "associations.png"
weight: 4
group: 1
---

## How did Sam and Alex get the same role? {#users}

1. In [Permissions](https://qmplus.app/module/admin/user-management/permissions), find *Monthly reports* under **Custom permissions**. Choose the information icon in **Info**.
2. In **Role associations**, select **Users**. Search for the person, then read **Association source** and the department.
3. Sam’s row says **Via user type** and names *Report reader*. Check that type under **User types**. Alex’s row says **Direct assignment**. Check Alex’s profile instead.

![Role associations showing Sam Demo via Report reader and Alex Example by direct assignment](associations.png "The same role has two different sources. Check for additional sources on each person’s row.")

## Check other references {#other}

- **Forms** includes form permissions, roles copied to new entries and current or published escalation settings. Historical versions and expressions are outside this list.
- **Workflows** includes saved escalation references, even disabled ones. A reference here does not give the right to perform a transition.
- **Departments** lists departments that explicitly reference this role.

## Interpret an empty result {#empty}

Clear the search on the current tab, select **All statuses** and check the selected department. Each tab keeps its own filters. The dialog shows saved references within your access. To answer whether someone can open a specific case, also check the active user type, department and [case filters](../../user-types/filters/#cases).
