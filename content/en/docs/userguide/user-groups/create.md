---
title: "Create a group with named members"
linkTitle: "Specific users"
description: "Find an existing group or create Safety team. Set its department, choose members and check the saved entry."
date: 2026-12-29
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
tags: ["User groups","Users","Membership"]
preview_image: "new.png"
weight: 1
group: 0
---

## Find the right group {#find}

Open [Groups](https://qmplus.app/module/admin/user/groups). The usual permission is [Administer user groups (11200)](../../../references/permissions/#role-11200). Access to user accounts alone does not include group administration. If you have a system administrator or QMPlus superadmin role, the direct page can be available even when the **Groups** tab is missing in Users & Departments.

![Groups selected directly under Admin, below Overview](group-menu.png "Open Groups from the Admin menu if you cannot find the tab in Users & Departments.")

1. Choose **All** so you also find inactive groups. Search for *Safety team*. Use the filter beside the search field to adjust department visibility.
2. Compare **Department**, **Type** and **Filter/Users**. Named groups show people. Query groups show criteria. A padlock indicates [group administrators](../administrators/).
3. Open an existing row to update it. For a new group choose **Create**.

![Groups in Users and Departments with named and filter-based groups](list.png "If your menu includes the Groups tab, it opens this list. Compare the group type and members before selecting a row.")

## Name the group and set visibility {#visibility}

Enter *Safety team* under **Name**. Add a description that explains the purpose, such as *Review local safety procedures.* Use the language flags if you want to add *HMS-gruppen* and a Norwegian description.

In **Visibility**, select the department that owns the group. Use the icon next to it to make the group available in that department alone or also in subordinate departments. This setting helps determine where people can find the group. It does not enroll everyone in those departments.

![New group with a name, description, visibility and Specific users](new.png "Use a name and description that a document owner will recognize when choosing participants.")

## Add the members {#people}

1. Keep **Type → Specific users**. Choose **Select users** below the type.
2. Check the department and visibility in the picker. Search for *Alex Example* and *Sam Example*. Select both and check **Selected users** at the top.
3. Confirm the selection at the bottom of the panel. Remove a wrong name with its **×**.
4. Decide whether to [name administrators](../administrators/). Choose **Create** in the group window. Reopen the row and check the names. For an existing group, finish with **Update**.

![User picker with Alex and Sam selected and Kim unselected](select.png "The selected count lets you check the list before going back to the group.")

Why does the list open at the top of the organisation? Check the [default department for user searches](../../general-preferences/search/#example).

If the right people change with their assignments, [create a query group](../query/) instead. To use the named group now, [choose it in a document folder](../folders/).
