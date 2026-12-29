---
title: "Compare saved versions and restore a layout"
linkTitle: "History and removal"
description: "Review an earlier configuration, understand the audience change on restore and distinguish deactivation from deletion."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Document dashboards","Version history","Dashboards"]
preview_image: "doc-history.png"
weight: 5
group: 1
---

## Compare saved configurations {#compare}

Open **History** on the saved dashboard. **Current saved version** appears first. Check the time, editor and number of components. In this example the older handbook had one component before *Fire safety* was added.

![History showing the current dashboard and an older one-component version](doc-history.png "Choose View details and preview to inspect a version without changing the dashboard.")

Select **View details and preview**. Compare the department, visibility, user types, columns and component settings. The preview uses the saved layout with the documents, folders, search results and wiki content you can access **today**. Historical document contents are separate from dashboard history.

![Saved configuration with audience information above a read-only preview](doc-detail.png "Compare the audience as well as the visible links. Close the preview to return to History.")

Older entries without the full component settings may lack preview and restore actions.

## Restore an earlier layout {#restore}

1. Check for changes you still want to keep. Restoring replaces the dashboard configuration, including unsaved edits and the selected user types.
2. On the older row, choose **Revert to this version**. Read the dashboard name and timestamp. **An older version without an audience restriction makes the dashboard available to all user types** within its department and access rules.
3. Choose **Cancel** to leave it alone or **Revert dashboard** to save the selected configuration as a new update. The previous saved version stays in history.
4. Check **Overview** and [test the reader view](../preview/) again.

![Revert confirmation with the selected date and user type warning](doc-restore.png "Restoring the dashboard changes its configuration. Document versions are managed separately.")

## Retire a dashboard {#retire}

Return to the [dashboard list](https://qmplus.app/module/admin/documents-hub/dashboards). Use the status control on the row to deactivate the dashboard temporarily. Find it under **Inactive** to activate it again. For permanent removal, use the row’s delete action and enter the exact dashboard name to confirm. History restores a version of an existing dashboard. Do not rely on it to recover a deleted dashboard.
