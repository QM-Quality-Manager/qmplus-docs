---
title: "Build a report query and export rows"
linkTitle: "Build a report query and export rows"
description: "Find a list of open high-priority messages with their deadlines."
weight: 3
group: 0
tags: ["Reports and status", "Queries", "Select the fields"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "user"
---

[Open Queries in QM+](https://qmplus.app/module/report/query).

## Select the fields {#steps}

![Query builder with the case type above the first field selector](screen-queries.png "Choose a case type first. It determines which fields you can select in the rows below.")

1. Open **Reports → Queries** and create a query. Name it *Urgent school reports*. Choose Messages as the case type. Include reference, department, owner, priority and due date as applicable.
2. Use **AND** between the priority and department conditions. To include either of two schools, put the schools in one **OR** group inside that selection.
3. Inspect **Results**. Check a matching row and make sure a low-priority message at the same school is absent. Adjust the visible columns, save and reopen the query.

## Check the result {#check}

Use Excel or CSV for the selected results. Verify the headings, dates and number of rows before sharing. Leave sensitive columns out if the recipient only needs totals.
