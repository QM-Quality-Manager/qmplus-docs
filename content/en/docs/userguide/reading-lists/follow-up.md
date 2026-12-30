---
title: "Send a reminder and export reading evidence"
linkTitle: "Reminders and evidence"
description: "Check who would receive an email, distinguish scheduled and manual follow-up, and export a filtered report."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Reading lists", "Reminders", "CSV", "Evidence"]
preview_image: "reminders.png"
audience: "admin"
weight: 12
group: 3
search_terms: ["Reminder deliveries", "Follow-up email", "Export reading evidence", "Reminder", "Send a reading reminder"]
---

Use scheduled follow-up for recurring reminders and manual follow-up when you want to check the recipients first. Both are separate from recording a reading confirmation.

## Set a schedule {#scheduled}

Check [reporting (11105) and reminders (11107)](../permissions/#roles) for the list’s department. Publishing with scheduled reader reminders enabled requires both in addition to management and publishing access.

In the list draft, open **More settings → Reminders and review**. Enable **scheduled email follow-up**, enter the number of days between recurring reminders and choose **Done**. Save and [review the list](../publish/). The owner’s review reminder is a separate option.

Turning off recurring reminders does not rule out email about newly assigned reading. Use preview for a rehearsal and stop before publication.

## Check a manual reminder {#preview}

1. Open [Reading status](../status/). Return to a current report if **As of** is set. Filter to the list and person you intend to contact. Check the outstanding assignment.
2. Choose **Follow-up**. Expand the recipient to inspect the address, subject and message. Check the eligible count and any reason a person is skipped.
3. To stop, choose **Close preview**. To send, choose **Queue follow-up email**. QM+ checks again for completed or inaccessible work before sending.

![Follow-up preview expanded for Sam with one eligible recipient](reminders.png "The example stops at preview. Queue follow-up email schedules delivery to the eligible recipients.")

Use **Actions (…) → Reminder deliveries** to check delivery status before retrying. Check [11107](../permissions/#roles) if follow-up is unavailable.

## Export the same scope {#export}

Return to the report and verify the department, list, person and dates. Choose **Actions (…) → Export CSV**. Open the file and compare the document and reader with **Details** in the report. An export filtered to Sam covers a different selection from the team report.

![Reading status actions menu with Export CSV and Reminder deliveries](export.png "Check the filters before exporting. A report viewer needs separate export permission.")

## When the assignment itself is wrong {#adjust}

With management and publication access, select the affected rows in a current **Assignments** view. Use **Change selected assignments** to preview a deadline change, a request to read again, withdrawal or restoration where offered. Check the affected count before **Apply**. A request to read again creates a fresh obligation. For an ordinary reminder use **Follow-up**.
