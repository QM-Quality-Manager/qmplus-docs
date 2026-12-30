---
title: "Find a report that disappeared after handover"
linkTitle: "Find a missing report"
description: "Find a report filed a day after the incident, even if another department now handles it. Check the original before reporting it again."
weight: 3
group: 0
tags: ["Report and handle an incident", "Archive", "Messages", "Incident date", "Case Department"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
preview_image: "screen-archive.png"
audience: "user"
tutorial: true
---

A teacher notices a loose handrail on **10 December**. The report goes in on **11 December**. Facilities takes over the repair. When the teacher looks for messages registered on the 10th, the report appears to be missing.

Already have a case number? Open the matching archive in step 1, search for the number and [verify the original report](#check). If the result is empty, check the [date field](#date) and [department](#department) before registering it again.

## Start with the record you need {#steps}

1. Open [Archive → Messages](https://qmplus.app/module/case/message) for the original report. If you have the number of the repair itself, go to [Archive → Actions](https://qmplus.app/module/case/action) instead.
2. In the search field **above the table**, try a distinctive word such as *handrail*. If the list is empty, clear the text and check which filters are already active.
3. Choose **Columns** to show the description, event date and registration date. In the example, both events happened on the 10th. Only the handrail report was registered on the 11th.

![Message cases showing a loose handrail and a blocked exit with different registration dates](screen-archive.png "Read the two dates across the same row. The handrail incident happened at 09:30 on 10 December and was registered at 10:00 the following day.")

## Choose the date you actually know {#date}

Open the funnel **Adjust filters** beside the table search. If there is already a date filter, remove that filter with its **×** before trying a different date field. Keep a note of your previous settings.

| What you know | Choose | Date in the example |
| --- | --- | --- |
| When the teacher noticed the problem | **Incident on** | 10 December |
| When the teacher submitted the report | **Registered on** | 11 December |
| When someone last changed the record | **Updated on** | Check the case history |

Choose **Incident on → Custom**. Set **From** and **To** to 10 December 2026 and choose **Apply filters**. To test the other route, replace that filter with **Registered on** for 11 December. You should find the same handrail report.

![Filtering sidebar with the custom range for the incident date](incident-date.png "Use the date of the event here. Adding a second filter for reports also registered on 10 December would exclude the handrail.")

## Check which department the list follows {#department}

The selector beside the funnel changes how QM+ uses your department scope. Look at its current label before searching again.

- Choose **Message Department** to look from the school where the report was registered.
- Choose **Case Department** to look from the department handling the case. In the example, that is Facilities if the case itself moved there. Assigning a repair to Facilities alone does not establish that the message moved.

If you selected **Departments** inside the filter panel, clear that specific filter for this comparison. Check the department at the top of QM+ and choose an available department that covers the record. The selector changes the list. It does not transfer a case or grant access.

## Confirm you found the original {#check}

Open the matching row and compare the reference, location, time and history. For the east staircase, check who now owns the [message](../handler/) and follow the link to the [repair](../actions/). Keep both references.

If it is still missing, remove **Case status** or **Case Status Group** filters that might exclude a closed case. Check [message access](../../../references/permissions/#role-230) with an administrator if the menu is missing. Give the handler the location and both dates before submitting another report. Restore your usual department and filters afterwards.
