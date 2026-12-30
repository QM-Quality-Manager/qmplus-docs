---
title: "Build a dashboard for document editors"
linkTitle: "Document editor dashboard"
description: "Give each editor a personal queue and a list of scheduled revisions on one shared dashboard. Check who is responsible and which deadline comes first."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["User type dashboards", "Document editors", "Document revisions", "Document cases", "Due dates"]
search_terms: ["editorial desk", "editor queue", "revision date", "reviewer", "document workflow", "document owner"]
preview_image: "editor.png"
audience: "admin"
tutorial: true
weight: 14
group: 3
---

Alex edits *Stair inspection* and is responsible for the next revision of *Evacuation plan*. One document needs an edit by 17 December. The other needs a review by 19 December. Build *Editorial desk* so Alex can see both deadlines without searching the archive.

![Editorial desk showing Stair inspection in the editing queue and Evacuation plan under My revisions](editor.png "The top table follows the assigned editor. The lower table follows the person responsible for a scheduled revision.")

## Open the saved Document editor type {#create}

1. Start with the [Document editor user type](../../user-types/document-editor/). For the example, use a test document with Alex listed under **Editors**, and a second one with a next revision date and Alex responsible for the revision.
2. Open **Admin → Users & Departments → [User Types](https://qmplus.app/module/admin/user-management/usertypes) → Document editor → Dashboards**. Choose **+**, enter *Editorial desk* under **Dashboard name** and choose **Create**.
3. Choose **Enable editing → Configure**. Select the department and visibility for the editorial team. Save changes. Set the grid to one column, or keep two columns and stretch each table across both.

Build this workspace on the user type. A [document dashboard](../../document-dashboards/) is for presenting content under **Documents**.

## Show each editor their own queue {#queue}

1. Choose **Add component → Document editors → Add**. Enter *My editing queue* as the **Component name**.
2. Select **Queue** and **Process**. Leave **Overview** and **Insights** off for this example. In the queue columns, keep the title, status, next revision date, due date, update date and editors visible.
3. Scroll to **Editor scope** and choose **Only me**. This follows the signed-in editor. Choosing **Selected editors** and picking Alex would give the team a list filtered to Alex.
4. Set the due soon window to **7** days and the queue page size to **25**. Choose **Save component**. These settings highlight work and size the list. They leave document dates unchanged.

![Editor scope set to Only me, with a seven-day window and 25 rows](editor-scope.png "Use Only me for a personal queue on a shared layout. An owner can be a different person from the assigned editor.")

Open **Queue** to find a case. Use **Process** for active hearings and audits linked to the documents. If you want to follow the person who owns each document, [compare Document owners](../responsibility/#owners).

## Add the revision schedule {#revisions}

1. Choose **Add component → Document revisions → Add**. Name it *My revision dates*.
2. Enable **My revisions**, **Overdue** and **Due soon**. Drag **My revisions** to the top so it opens first. Leave department and unassigned revisions off for this example.
3. Under **Revision responsibility**, set **Overdue** and **Due soon** to **Only mine**. This includes the reader’s own assignments across departments, subject to document access.
4. Set the due soon period to **7** days and **Rows per page** to **10**. Choose **Save component**. Drag the dotted handle to move the revision table below the queue. Choose **Disable editing**.

![Document revisions settings with My revisions, Overdue and Due soon selected](editor-revisions.png "Only documents with a next revision date appear. The first enabled tab opens by default.")

## Decide which date to act on {#test}

Have Alex activate *Document editor* in the intended department. Open [Dashboard](https://qmplus.app/module/dashboard) and choose **Select a dashboard → Editorial desk** with the **User type** badge. Compare these two records as of 15 December.

| Where to look | What Alex should find | What to do |
| --- | --- | --- |
| My editing queue → Queue | *Stair inspection* has a **due date of 17 December** and a **next revision date of 22 December**. | Open the document case and check the current workflow step. Finish the edit by the 17th. Sam handles the scheduled revision. |
| My revision dates → Due soon | *Evacuation plan*, version 3, is due for revision on **19 December**. | Select **Open case** to inspect the document. Alex can be responsible for this revision even if another person edits the document. |

If the queue is empty, check the **All** filter, [the Editors field on the case](../../user-types/document-editor/#assign) and the reader’s access. If a revision is missing, check its next revision date and responsible person. A case deadline alone cannot put a document in [Document revisions](../revisions/#revisions).

Finally, have another editor open the same dashboard. The tables should stay in place and the rows should follow that editor’s assignments.
