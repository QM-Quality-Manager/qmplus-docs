---
title: "Update an activity"
linkTitle: "Update an activity"
description: "Find a saved activity, move one inspection or change the remaining dates in a series."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Activities","Activity plan","Recurring activities"]
preview_image: "scope.png"
weight: 6
group: 1
---

## Open the date you want to change {#find}

In **Activity plan**, choose the activity on the date you need, then **Open activity**. If you do not know the date, use [Search Activities](https://qmplus.app/module/calendar/search-activities/).

1. Enter part of the **Activity Name**, such as *North School*, or select a calendar. Choose **Search**.
2. Select the entry count or the arrow on the right to expand the result. For a recurring activity, choose the **dated row**. The latest dates appear first.
3. Check **Activity details** and choose **Edit** at the top. If the button is missing, check [Activity administrator (ID 66)](../../../references/permissions/#role-66).

![Expanded search result showing the four January inspections in reverse date order](search.png "Choose the 12 January row to open the second inspection. Clicking the activity title can open a different date.")

![Activity overview with Edit beside Delete in the top bar](details.png "Edit opens Overview, Tasks and Participants for the saved activity.")

## Move just one inspection {#one}

The inspection on 12 January needs to start an hour later. Keep the **Periodic** activity type. Under **Schedule**, check that **First date** shows 12 January. Change the end to 11:00 and the start to 10:00. Leave the repeat pattern and ending unchanged.

![The selected date, 12 January, with the time changed to 10:00–11:00](move.png "First date shows the occurrence you opened. Check it before making the change.")

Choose **Save**, decide whether to [notify participants](../save/#email) and choose **Save** again. In **Save changes for**, leave **This event** selected and choose **Save**. Check 12 January at 10:00 and 19 January at 09:00 in Activity plan.

## Choose which dates to update {#scope}

For a **Single** activity, edit the details, save, confirm the email choice and confirm **This event**. For a **Periodic** activity, choose the scope in the last dialog.

![Save changes for with This event selected, a dated middle option and All events](scope.png "The date beside the middle option is the original start of the occurrence you opened.")

| Choice | Effect on the schedule |
| --- | --- |
| **This event** | Change the start and end of the selected occurrence. Use this for one late start. |
| **This and Future events from** | Recalculate the schedule from the displayed occurrence onward. Choose this to start a new pattern on 12 January and keep 5 January as it was. |
| **All events** | Recalculate upcoming dates from now. Past dates stay in place. This can affect upcoming inspections before the one you opened. |

If the date is wrong or missing, choose **Cancel** and open the correct dated row. When you change a series with a fixed count, earlier occurrences count towards the total. Check the last date and any dates where people have already submitted work.

## Change instructions or participants {#shared}

Use **Overview** for the name and description, [Tasks](../tasks/) for instructions and [Participants](../participants/) for the people involved. Review the [reminder](../save/#reminder) if the time changes.

> **Some details apply across the series.** Choosing **This event** limits the time change to one occurrence. Changes to the name, instructions, participant selection or reminder can affect other dates. For a one-off inspection with a different team or task, consider a [separate activity](../create/).
