---
title: "Choose which departments a calendar reaches"
linkTitle: "Department visibility"
description: "Compare the five visibility settings with an example spanning a municipality, a school and a team."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
tags: ["Calendars","Departments","Visibility"]
preview_image: "visibility.png"
weight: 3
group: 0
---

## Start with the department that manages the calendar {#owner}

Suppose the [department tree](../../departments/create/#child) has three levels. *Demokommune* contains *North School*, which contains *Facilities*. North School is a direct child of Demokommune. Facilities is two levels below it.

In [Admin → Calendars](https://qmplus.app/module/admin/calendar), choose the pencil beside *Safety rounds*. Set **Department** to *Demokommune* and open **Visibility**. The table shows the intended scope of each choice for this example.

Should Facilities see the calendar as well as North School? A setting limited to direct children of Demokommune stops at North School. To include Facilities, the scope must reach a second level. The other choice is whether Demokommune itself should see the calendar.

## Compare the five choices {#options}

| Visibility | Departments in scope |
| --- | --- |
| This department | Demokommune only |
| This and direct subordinate departments | Demokommune and North School |
| This and subordinate departments | Demokommune, North School and Facilities |
| Direct subordinate departments | North School only |
| Subordinate department | North School and Facilities |

![Visibility dropdown with the five options for the selected department and its descendants](visibility.png "Direct means one level down. For all schools and their teams, use This and subordinate departments.")

Select the setting and choose **Save changes**. If only North School and its teams need a calendar of their own, choose *North School* as **Department** and **This and subordinate departments** as **Visibility**.

## Verify the result {#verify}

Check [Activity plan](../plan/#show) from a department that should see the calendar. If you have access to several departments, check a second level as well. The administration list can include calendars owned by other departments, so finding a row there does not establish what a colleague sees.

> **Check direct children carefully.** With **Direct subordinate departments**, a calendar may be missing from the child department’s list. Verify it from that department before relying on it. If it is missing, give your administrator the calendar name, parent department and affected child department.

To change only your own view, use the [personal switch](../plan/#show). To change which departments you search, use the [list filter](../find/#filter).
