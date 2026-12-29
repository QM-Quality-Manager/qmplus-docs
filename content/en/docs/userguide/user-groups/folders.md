---
title: "Give a group access to a document folder"
linkTitle: "Set folder access"
description: "Choose allowed groups on a new or existing folder, understand disabled choices and confirm the effect on documents."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["User groups","Document folders","Membership"]
preview_image: "folder.png"
weight: 4
group: 1
---

## Choose the folder {#choose}

Open **Admin → Documents → [Documents Manager](https://qmplus.app/module/admin/documents-hub/documents)**. Check [document administration (7)](../../../references/permissions/#role-7) if you cannot reach it.

- **Existing folder** — select the folder in the tree. Check its path, then choose **Configure** to open **Folder Configuration**. Select the actual folder if you are at the top of the tree.
- **New folder** — choose the intended parent, then **New Folder**. Enter *Safety procedures* and the name in each active language. Check the department and visibility proposed for the folder.

![Documents Manager toolbar with New Folder, Configure and the selected folder path](manager.png "Select the folder before opening Configure. Look at its parent as well as its name.")

## Set the restriction {#apply}

1. Find **Group restrictions → Allowed user groups (any one)**. Choose *Safety team*.
2. Keep just that group if only the team should meet this folder’s group requirement. Adding *Safety coordinators* here would let either group qualify. To require both, see [parent and child folders](../access/#levels).
3. Review any **Inherited requirements** and choose **Save**.
4. Check the groups in **Apply document restrictions?**. Choose **Apply restrictions** to save or **Cancel** to go back. Reopen the folder and verify it with an intended reader.

![Safety team selected under Group restrictions in the new folder panel](folder.png "The folder’s department visibility and the group requirement are separate settings.")

![Confirmation listing Safety team and the effect on other document placements](confirm.png "Before confirming, consider every document in this folder and its subfolders.")

## Why is a group greyed out? {#change}

The person changing the folder needs access to its settings. The following checks apply separately from permission to edit the group itself.

| Group | Who can change the folder assignment? |
| --- | --- |
| No named administrators | A member can add or remove that group. A system administrator can change any group assignment. |
| Has administrators | You normally need to administer **every protected group in both the saved and proposed selections**. This includes protected groups you intend to keep or remove. System administrators and QMPlus superadmins override this administrator check. |

![Active group list with Fire wardens unavailable for selection](allowed.png "A disabled group can be visible even when you cannot assign it. Check membership or the group’s administrators.")

For example, if *Safety coordinators* is already on the folder and protected, membership of *Safety team* alone is insufficient to add it. Ask someone who administers the protected group and can assign the new group.

## Remove a requirement {#remove}

In **Configure**, remove the relevant group with **×** and save. Removing one of several allowed groups can narrow access. Removing the last one can widen it. Read the confirmation and use **Remove restriction** if that is the intended result. Parent folders, other document placements and document permissions still apply.
