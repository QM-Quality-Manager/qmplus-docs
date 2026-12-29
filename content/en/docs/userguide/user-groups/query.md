---
title: "Build a group from filters"
linkTitle: "Query groups"
description: "Combine departments, user types and permissions. Test who matches and check what changes when you edit a filter."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["User groups","User types","Membership"]
preview_image: "query.png"
weight: 2
group: 0
---

## Create Safety coordinators {#filters}

Open [Groups](https://qmplus.app/module/admin/user/groups), choose **Create** and enter *Safety coordinators*. Set group visibility to the department where the group should be available. Change **Type** to **Query**.

1. Select **Add filter → Departments** and choose *Demokommune*. This is a membership condition. To include people from other departments, add the relevant departments to the filter.
2. Choose **Add filter → User types**. Open the picker and select *Safety coordinator*.
3. If you need a specific role, choose **Add filter → Permissions** and select that role. Leave this filter out for the example. It tests existing assignments and grants no new permission.
4. Choose **Create**, reopen the group and check **Filters**. If you edit an existing group, use **Update**.

![Filter menu listing Departments, User types and Permissions](add-filter.png "Add filter offers the criteria you have not used yet.")

## Work out who matches {#match}

For **folder access and the group preview**, the account and group must be active. A query needs at least one populated criterion. Within a filter, any selected value matches. Across filters, the person must meet every populated condition.

| Saved filters | Who matches |
| --- | --- |
| Departments = North School, South School | People assigned to either school. |
| Add User types = Safety coordinator | People with an assignment at either school and the coordinator type. |
| Also add Permissions = Safety review | People who also have the role directly or through an active user type. |

QM+ checks active assignments across the account. The selected department and user type can come from different assignments. A person who works at North School and coordinates safety at South School can therefore match a North School filter plus the coordinator type. Check a multi-department account if that distinction matters.

![Safety coordinators query with Demokommune and Safety coordinator selected](query.png "Visibility controls where the group is available. Departments under Filters helps decide who belongs.")

## Verify a change {#verify}

Reopen the row after changing or removing a filter. In the current editor, clearing the last value of a filter can leave its earlier value saved. If the old criterion remains, use a group with the intended filters and check the affected folders before replacing the old group.

To see names, use [Preview in a document hearing or audit](../reviews/#preview) and cancel the draft if you are only checking. For a precise invitation list, read [how participant selection differs](../reviews/#recipients) first.
