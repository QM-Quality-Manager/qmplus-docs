---
title: "Start a user search in the right department"
linkTitle: "User search"
description: "Compare local and organisation-wide searches in the same picker and find out why a colleague may be missing."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["General preferences","User search","Departments","User groups"]
preview_image: "wide.png"
weight: 4
group: 1
---

## Choose where searches start {#setting}

In **General → User search**, set **Search all departments by default** and choose **Save changes**. This option sets the starting department in supported user pickers, including the picker for named group members. Leave it off to keep each picker’s usual starting point.

![Search all departments by default switched on in User search](scope.png "A cross-department team can start at the top and narrow the search when needed.")

| Situation | Where the search starts |
| --- | --- |
| Off | The picker’s own default, often the current department and its subdepartments. |
| On, with no department restriction | The top department in the organisation and its subdepartments. |
| On, with a specific branch required | Within that branch. The picker keeps its existing restriction. |

A wider starting search gives no extra permissions. It leaves existing selections, group membership and the department in the main navigator unchanged. Some pickers have their own search rules or remember an earlier choice.

## Compare the same picker {#example}

Suppose Alex and Sam at *North School* already belong to *Safety team*. You want to find Kim at another school. If you manage user groups, open [Groups → Safety team → Select users](../../user-groups/create/#people).

### Local search {#local}

1. From *North School*, open a group of type **Specific users** and choose **Select users**. Look at **Department** and **Visibility** before entering a name.
2. With the local starting point, the list below **All users** shows the two people at North School. The heading refers to the current filter.

![User picker starting at North School with Alex and Sam selected and listed](local.png "The department field shows why a colleague from another school is missing.")

### Search across departments {#wide}

1. After the organisation-wide default is saved, reopen the picker. In this example the department is now *Demokommune*. Kim appears as an additional result. **Selected users** still contains just Alex and Sam.
2. To narrow this search, change **Department** and **Visibility** in the picker. Close it without confirming if you are only testing. A change to this filter does not change the default for other users.

![Same user picker starting at Demokommune with Kim available and two users still selected](wide.png "Kim is available to select. Finding someone does not add them to the group.")

## A person is still missing {#missing}

Clear the search text, reopen the picker and check the department and whether subdepartments are included. A picker for case handlers can also require the right role. Check the person’s [active account and department assignments](../../users/access/). If the task limits selection to one branch, changing this default cannot expand it.
