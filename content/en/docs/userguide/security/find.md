---
title: "Find a login attempt"
linkTitle: "Find an attempt"
description: "Use the reported time and department to narrow the history before choosing a person."
date: 2026-12-29
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
tags: ["Security", "Login history", "Filters", "Departments"]
preview_image: "scope.png"
weight: 1
group: 0
---

Sam reports a sign-in problem at about 08:15 this morning. Start with the time and the account Sam tried to use. You want to see both the failed attempt and any later success.

## Open Logins and choose the scope

![Security overview with separate cards for tokens and login history](screen-security-overview.png "Use the Security card on the right to review sign-in attempts.")

1. Go to **Admin → Security → Overview** and choose **View Security**, or open the **Security** tab. The page heading is **Logins**.
2. Check the selected department in the navigator. Under **Visibility**, choose **This department** for that department alone or **This and subordinate departments** to include its branches.
3. For a failed sign-in that might have no linked account, start at the organization’s top department with subordinate departments included. This view also includes attempts with no recorded department or user.

![Visibility options in Logins beside Search and the filter button](scope.png "The department selected in the navigator is the starting point for both options.")

## Narrow the time period

1. Choose the funnel beside **Search** to open **Filtering**. Choose **Date range**.
2. Select **Today** for Sam’s report. For an earlier incident, choose **Yesterday** or **Custom** and set the dates.
3. Choose **Apply filters**. Check the active filters above the results. You can reopen them there.

![Filtering panel offering User and Date range](filters.png "Choose Date range first. A User filter can hide attempts that QM+ could not link to an account.")

![Date range set to Today in the filtering panel](today.png "Today covers the day you run the search. Use Custom to return to a specific date.")

## Find both attempts

Enter Sam’s email or username in **Search**. If the person has a support reference from the failed attempt, you can also search for that reference. Clear the search text if it removes an expected row.

Scroll across to **Created on** and compare the rows around 08:15. In the example, the 08:12 failure and 08:18 success are separate events. [Read the status and context](../read/) for each one.

For activity already linked to a known account, add **User** and select that person. When available, the **Security** tab on the person’s own user record also shows their history. There the account is fixed and **Date range** is the available filter.
