---
title: "Find your way around the designer"
linkTitle: "The designer"
description: "Open the right workflow, choose an editing view and understand which changes are saved immediately."
date: 2026-12-28
lastmod: "2026-12-29"
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Administration", "Languages", "Saving changes"]
preview_image: header.png
weight: 2
group: 0
---

## Find or create a workflow

1. Go to **Admin → Workflows & Rules → Workflows**.
2. Search by name. Select **All** if the workflow is missing from **Active**.
3. Select a row to open an existing workflow. Choose **Create** to start with a blank workflow.

![Workflows and Rules with the workflow list, search and Create](list.png "Use the tabs to switch between workflows and rules. Create is at the top right of the list.")

## Read the workspace

![Deviation handling header showing the language selector, tabs and Save changes](header.png "Read the header from left to right. Check the workflow name before editing.")

1. **Name and type** identify the workflow. When creating one, select **Case type** to reveal the tabs.
2. **Tabs** group the settings. Use **Structure** to compare rows and **Diagram** to follow connections. Both views edit the same workflow.
3. **Language and saving** are on the right. The flag changes the language in which you enter names and descriptions. The gear lets you select languages. Your own interface language controls the QM+ menus.

## Choose a tab

| I want to | Choose |
| --- | --- |
| Set start, closure, sharing or automatic handling | [General](../general/) |
| Create a status, transition or dialog | [Structure](../statuses/) |
| See where a case can go | [Diagram](../diagram/) |
| Control recipients and channels | [Notifications](../notifications/) |
| Set deadlines and follower access | [Case settings](../case-settings/) |
| Set document positions and the default document type | [Templates](../documents/), for documents |

**Guide** opens the help inside the designer.

## Know which Save button to use

In a **new workflow**, **Save changes** in the side panel adds an item to the workflow you are building. Then choose **Save changes** at the top to create the workflow itself.

In an **existing workflow**, saving a status, transition or dialog in its side panel saves that item immediately. Activation and deactivation can also take effect immediately. Save workflow settings, such as a changed start status, using the top button.

> **Back** does not undo changes you have saved. Look for **Workflow saved** after saving from the header. Reopen the workflow to verify the change.
