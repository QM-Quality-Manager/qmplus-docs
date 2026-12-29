---
title: "Deactivate or restore a department"
linkTitle: "Department status"
description: "Check which children and user assignments are affected and distinguish the row action from the bulk operation in Tools."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Departments","User types","Administration"]
preview_image: "actions.png"
weight: 3
group: 1
---

## Deactivate a branch {#deactivate}

Deactivating a department also deactivates its children and related user type assignments. If Sam alone is leaving the school, [change Sam’s assignment](../../users/access/) instead.

1. In [Departments](https://qmplus.app/module/admin/user-management/departments), select the school’s parent. In **Overview**, find the school under **Subordinate departments → Active**.
2. Check which departments sit under the school. On the school’s row choose **Deactivate** and read the warning.
3. To proceed for the whole branch, choose **Confirm**. Check the **Inactive** list under the parent.

## Restore a department {#restore}

Under **Inactive**, choose **Activate** on the row. The activation dialog defaults to **Current department only**. Choose the option that includes child departments if you want to restore the branch. Confirm the scope, then check **Active** and verify the related user type assignments on an affected profile.

## What does Tools do? {#tools}

![Department Tools showing the Execute button for disabled departments](actions.png "Execute starts processing across deactivated departments. It can affect multiple branches.")

**Tools → Execute** processes deactivated departments and their active children to disable related user types for users. It starts the operation when selected. To check a single department’s status, use the **Overview** filters.
