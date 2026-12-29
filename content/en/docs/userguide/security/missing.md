---
title: "Find a missing attempt or retry a search"
linkTitle: "Missing results"
description: "Distinguish a search with no matches from a history request that failed."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Security", "Login history", "Filters", "Troubleshooting"]
preview_image: "empty.png"
weight: 4
group: 1
---

If Sam’s successful login appears but the failed attempt is missing, check what the view is excluding. Change one setting at a time so you can see which one made a difference.

## The table is empty or only shows a success

![No login history found message in the table](empty.png "The current selection returned no rows. The search text and filters both affect the result.")

1. If you opened the user’s own record, switch to [Security → Logins](https://qmplus.app/module/admin/security-hub/security) for the organization.
2. Clear **Search**. Remove the **User** filter. A failed provider login can be missing a QM+ user ID.
3. Select the top department in the navigator and choose **This and subordinate departments**. Attempts without a department can now appear.
4. Check **Date range**. For a report made after midnight, include the previous day. Choose **Apply filters**. The × at the end of the filters row clears the active filters together.
5. Check the sort order and use the page controls. Search again using the provider account or a support reference, if known.

Older records can lack a login department. QM+ may use the user’s department membership to include those rows in a department search. A blank historical field stays blank.

## The map has no points

Check the table and the current page. If the rows have no usable coordinates, you can still review the times, statuses and [available details](../details/).

## The history could not be loaded

If you see **Login history could not be loaded**, choose **Try again**. If the error continues, note the department, time period and error text. Ask your administrator to check access to login history and the service response. A failed request tells you nothing about whether an attempt took place.
