---
title: "Build the employee dashboard and complete the reading"
linkTitle: "Employee reading dashboard"
description: "Set up My working day with a reading queue, then follow Alex from one outstanding document to two confirmed procedures."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Reading lists", "Employee", "Dashboard", "Reading assignments"]
search_terms: ["Employee reading", "My required reading", "Complete reading"]
preview_image: "employee.png"
audience: "user"
weight: 15
group: 4
tutorial: true
---

**Practising with the screenshots?** Imagine the [spring list](../build-list/) has been published. Find the outstanding procedure in the employee view below. Predict which tab it will move to, then compare the last picture. You can finish without changing a shared dashboard or confirming anything.

**Following along in QMPlus?** Start with a published list assigned to Alex and Sam, two required procedures and an optional handbook. Both readers have already confirmed the evacuation procedure. An administrator edits the shared layout in step 1. If it already exists, [start at step 2](#open). Alex uses their own employee account for steps 2 and 3. Sam’s progress stays separate.

## 1. Administrator — build the shared layout {#layout}

1. Open **Admin → Users & Departments → [User Types](https://qmplus.app/module/admin/user-management/usertypes)**. Choose *Employee → Dashboards*.
2. Select *My working day*. If you are starting from scratch, choose **+**, enter *My working day* and choose **Create**. Under **Enable editing → Configure**, set department and visibility for North School and save. Use two columns.
3. For the other daily tasks, follow [Build an employee dashboard](../../user-type-dashboards/employee/). Set *Report an issue* and *My follow-up* side by side, with *This week* below.
4. With editing enabled, choose **Add component → Reading lists → Add**. Enter *My required reading*. Under **Lists to show**, choose **All assigned lists**. Save the component.

![Reading lists component configured to show all lists assigned to the viewer](widget.png "Leave All assigned lists selected so employees can also find reading assigned later.")

Use the dotted handle to move the component above both cards. Drag the lower-right corner to span both columns. Allow room for the progress bar, section tabs and a document row. Choose **Disable editing**.

If your preview is empty, check the list under [Preview as a reader](../publish/#simulate) before changing any assignments. The administrator sees their own reading here.

## 2. Alex — find the outstanding document {#open}

Select *North School* and *Employee*. Open [Dashboard](https://qmplus.app/module/dashboard), choose **Select a dashboard → My working day** and look for the **User type** badge.

![My working day with one outstanding document above reporting, tasks and the weekly plan](employee.png "Alex has completed one of two required procedures. The second is due on 12 January.")

Open **Optional** to see *Employee handbook*. Return to **Outstanding**. Select *Reporting accidents and near misses*. Check the title and language, then read the document.

![The assigned procedure open with the acknowledgement still clear](open.png "Opening the procedure lets Alex read it. Closing it now leaves one confirmation outstanding.")

## 3. Alex — confirm the procedure {#confirm}

Tick **I confirm that I have read this document** and choose **Confirm reading**. Return to the dashboard. Select **Confirmed** to find both procedures and the dates.

![Confirmed tab showing both required procedures and a full progress bar](confirmed.png "The list is complete at two of two. Alex can still open the optional handbook.")

## 4. Check the result {#test}

- **Alex** can find both procedures in **Signature history**. If the checkbox is unavailable, [check the reader’s own session](../permissions/#test).
- **Sam** opens the same dashboard and still has one outstanding procedure. Alex’s confirmation changes only Alex’s progress.
- **Kim**, the leader, can now [find the missing confirmation in Reading status](../leader/).
