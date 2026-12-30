---
title: "Follow up the one missing reading confirmation"
linkTitle: "Follow up overdue reading"
description: "Use the school report to explain 75% completion, check Sam’s outstanding assignment and preview a targeted reminder."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Reading lists", "Leader", "Overdue", "Reading status"]
search_terms: ["Leader reading report", "Missing acknowledgement", "75% reading"]
preview_image: "people.png"
audience: "admin"
weight: 16
group: 4
tutorial: true
---

It is 14 January. Two employees were assigned the [spring list](../build-list/) on 5 January, with a deadline of 12 January. Alex finished both procedures. Sam says the second one was opened. Find out who needs a reminder and what is missing.

## 1. Isolate the school’s list {#scope}

1. Open **Admin → [Reading lists](https://qmplus.app/module/admin/reading-lists)**. Find *Mandatory reading – Spring 2027* and select **Reading status** on that row.
2. Open **Report filters**. Choose *North School*, leave child departments out and check the list title. Clear any person, status and historical date filters. Select **Show results**.
3. Choose **People**. Check the last assignment scan and report time. Read **Confirmed** and **Remaining** together.

![People view showing Alex with two of two and Sam with one of two](people.png "Three of four assignments are confirmed. Only Alex has completed the whole list.")

## 2. Explain the 75% {#numbers}

| Reader | Evacuation procedure | Reporting accidents and near misses | Confirmed |
| --- | --- | --- | --- |
| Alex | Confirmed | Confirmed | 2 of 2 |
| Sam | Confirmed | Opened, awaiting confirmation | 1 of 2 |

Three confirmations divided by four required assignments gives **75%**. One of two people has finished the entire list, which is **50%**. The optional handbook contributes no required assignments. The same row accounts for both *Remaining 1* and *Overdue 1*.

## 3. Check what happened {#details}

Select **Sam Example**. Find the row for *Reporting accidents and near misses*. Check the deadline, status and blank confirmation date.

![Sam’s assignments with one confirmed procedure and one overdue procedure awaiting confirmation](sam.png "The procedure was opened. QM+ is still waiting for Sam to confirm reading.")

Choose **Details** to inspect the assigned revision. Compare it with the confirmed evacuation procedure, which has a confirmation date and a confirmed revision. If the missing item shows **Access blocked**, investigate [document access](../troubleshooting/#missing) first.

## 4. Preview the reminder {#test}

Keep Sam and the spring list in the filter labels. Choose **Follow-up**. Expand Sam’s row. You should see one eligible recipient. If you also see Alex, close the preview and check the filters and assignment dates.

![Follow-up preview for Sam alone with the message and delivery action](reminders.png "For a practice run, choose Close preview. Queue follow-up email sends the request for delivery.")

For a real reminder, choose **Queue follow-up email** once. Check [Reminder deliveries](../follow-up/#preview) before trying again. Sam can return to [the reading dashboard](../employee/#confirm) to complete the task.

Return to **People**, clear the person filter and refresh after Sam confirms. With the same four assignments, expect **4/4 confirmed** and **0 remaining**. A confirmation after 12 January can still be marked late. If evidence is needed, [export the team report](../follow-up/#export).
