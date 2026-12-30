---
title: "Create a user type for a deviation team"
linkTitle: "Create a user type"
description: "Set up a shared user type, choose what handlers can do, assign it to one person in a department and check their access."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["User types","Create a user type","Permissions","Case handling","Departments","Starting page"]
preview_image: "deviation-team.png"
audience: "admin"
tutorial: true
weight: 1
group: 0
search_terms: ["How to create a user type", "Create user type"]
---

Sam and two colleagues will handle deviations in one department. They need to start on **Home**, find messages and follow them up. Create *Deviation team* once, try it with Sam, then give the same settings to the other two people.

[What is a user type?](../../../explanation/user-types/) If the team type already exists, [assign it in a department](../../users/access/#assign).

## Check who needs the same access {#find}

Open [User Types](https://qmplus.app/module/admin/user-management/usertypes) under **Admin → Users & Departments**. Select **All** and search for *Deviation team*. This includes inactive types. Open a match and check its department, permissions and filters.

Changing a shared type affects everyone who uses it. If only three people in a larger group should handle deviations, give those three a separate type. If the existing type already fits, [skip to assignment](#assign).

## Set the name, department and starting page {#create}

1. Choose **Create**. In **Overview**, enter *Deviation team* under **Name** and *Handles deviations in this department* under **Description**.
2. If you use multiple languages, switch languages with the flag and enter the name in each selected language. Use *Avviksteam* in Norwegian.
3. Check **Department**. It starts with your current department. Choose where the type should be available. You will pair it with Sam’s department on the user profile later.
4. Change **Default starting page** from **Dashboards** to **Home**. The starting page decides where Sam lands. The next step gives Sam access to it.

![New Deviation team user type with a department and Home selected](deviation-team.png "Check the two fields under Navigation settings together. Sam needs the right department and permission to open Home.")

## Choose what the team can do {#roles}

In **Overview**, choose **Configure permissions → System**. Search for each name or ID separately. Check the name before ticking the box. A search for *80* can also match a longer ID. Clear the search between selections. Your choices stay selected.

| Goal | Permission | What to check |
| --- | --- | --- |
| Start on Home | [Home · 80](../../../references/permissions/#role-80) | Matches the starting page you chose. |
| Find reports in the archive | [Message Cases · 230](../../../references/permissions/#role-230) | Opens the message archive. Which messages appear also depends on access to the records. |
| Handle deviations | [Process message · 55](../../../references/permissions/#role-55) | Also allows registration on behalf of others and creating or changing actions. Leave it out for someone who only needs to read. |

![Process message selected in the system role picker with three selections in total](system.png "The search shows one match for 55. The button counts all three selections across the groups.")

1. Choose **Save (3 selected)** for this example. Check the three names back on the type. If your starting selection was different, the count will differ.
2. If the team should see only certain forms, open **Fine-grained permissions → Available forms**. Leaving this empty adds no form filter. Selecting a form only narrows existing access. [Check workflow, status and category filters](../filters/#cases).
3. Choose **Save** in the header to save the user type. Find it again under **Active** and reopen it. Check the starting page and saved permissions. The [shared dashboards](../permissions/#dashboards) are available after saving.

Closing a deviation is a separate decision. If the team should close cases, check [Close message · 162](../../../references/permissions/#role-162) and whether the workflow offers the transition. Some permissions require [a module that we at QM+ enable for your organization](../../permissions/assign/#modules).

## Give Sam the type and test it {#assign}

1. Open Sam in [Users](https://qmplus.app/module/admin/user-management/users) and choose **Types & Permissions → Assign types**. Complete an empty row or choose **Add department**.
2. Select Sam’s department and *Deviation team* in the same row. Keep any unrelated assignments. Choose **Save**, reopen the profile and [check the pair](../../users/access/#assign).
3. Have Sam use that department with *Deviation team* active. Check that **Home** opens. In [Archive → Messages](https://qmplus.app/module/case/message), find an ordinary test message the team should handle. Open the case and check the available actions without changing it.
4. Check a second case outside any filter you set. Once the results match your intent, repeat the assignment for the other team members.

## If Sam gets a different result {#check}

- **The type is missing from the list.** Check its status, department and whether Sam already has it there. Check [which types you can assign](../filters/#assignable).
- **Home opens but Messages is missing.** Check the active type and permission 230. Reopen the type to see whether you saved both the picker and the type.
- **The archive opens but the case is missing.** Check the [dates and department](../../case-handling/archive/) first. Then compare Sam’s form roles and case filters with the test case.

To keep new deviations from one form within this team, [connect a custom role to the form and the user type](../../permissions/restrict-deviations/).
