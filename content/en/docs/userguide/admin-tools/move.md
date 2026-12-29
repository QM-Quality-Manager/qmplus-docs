---
title: "Move data between departments"
linkTitle: "Move data between departments"
description: "Preview changes to department references and follow a move that stops partway through."
weight: 3
group: 0
tags: ["Administration and tools", "Move Data", "Prepare a move"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Move Data in QM+](https://qmplus.app/module/admin/tools-hub/move-data).

## Prepare a move {#steps}

![Move data between departments with the operation history and new move button](screen-move.png "Check the operation history before starting a move for the same departments.")

1. Open **Tools → Move Data → New move**. Select the old department as source and the receiving department as destination. Use each source once. A destination cannot also be a source in the same move. To change only the hierarchy, use [Departments](../../departments/).
2. Review the history options. Including historical snapshots can change old configurations. The broader option for completed content can also change department references in audit history and former memberships. Preview again after any change.
3. Choose **Preview move**. Compare planned counts, preserved references and blocked items. Resolve conflicts and repeat. For a large operation use background preview and open its result in operation history.
4. When ready, review the confirmation and choose **Execute**. Record the job reference. Closing the window does not stop the job. Completed batches remain if it stops, and the whole job cannot be undone at once.

## Check the result {#check}

Use operation history to check saved counts, failures and remaining work. If the result is uncertain, refresh the job status before starting anything again. Resume the existing operation where offered.
