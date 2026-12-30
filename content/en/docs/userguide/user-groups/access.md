---
title: "Check who can open a document"
linkTitle: "Inherited access"
description: "Work through parent folders and documents in several locations. Trace a missing document from a dashboard or link."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
tags: ["User groups","Document folders","Membership"]
preview_image: "existing.png"
weight: 5
group: 1
---

## One folder or several levels? {#levels}

Suppose *Safety procedures* allows *Safety team*. Its subfolder *Inspection plans* allows *Safety coordinators*. Open the subfolder’s **Configure** panel and read both **Allowed user groups** and **Inherited requirements**.

![Inspection plans with Safety coordinators selected and Safety team inherited from Safety procedures](existing.png "The selected group applies here. The inherited requirement comes from Safety procedures.")

For an ordinary reader, membership or administrator status in **one group per restricted folder** satisfies that folder’s requirement. Assume the folders are active and the reader already has the necessary document permissions.

Compare the two levels above with a single folder that allows both groups. The table shows which folders each reader can open.

| Reader’s groups | One folder | Two levels |
| --- | --- | --- |
| Safety team only | The folder | Parent only |
| Safety coordinators only | The folder | Neither |
| Both groups | The folder | Both |
| Neither group | None | Neither |

A subfolder with no groups of its own still follows its parents. To change an inherited requirement, open the folder named under **Inherited requirements**. Consider the other subfolders before you save.

## A document appears in two folders {#placements}

An inspection checklist appears in *Inspection plans* and in an unrestricted *Staff handbook* folder. The checklist still requires access through *Safety procedures* and *Inspection plans*. Adding the second link does not open it to everyone.

QM+ checks **every current and published folder placement**. If a reader can open the handbook but the checklist is missing, compare the placements of the latest saved and published versions. The same check follows the document into [document dashboards](../../document-dashboards/preview/), search results, shortcuts and direct links.

Suppose Sam leaves the group. A saved link to the checklist still points to the same document. If this group was Sam’s only way to meet a folder requirement, opening the link now fails. Sam may still appear on a [hearing created earlier](../reviews/#send), because the hearing keeps its own participants.

## Check a missing document {#check}

1. Ask which department the reader is viewing. Check folder status and visibility at every level.
2. Check the document’s own permissions and all folder placements. For each restricted level, find one active group the reader belongs to or administers.
3. Check the saved member names or [query filters](../query/#match). A deactivated group can no longer satisfy a requirement. A new group with the same name is a separate group.
4. Ask the reader to reopen the folder and then the document. If only a dashboard component is missing, check its [audience and filters](../../document-dashboards/preview/#missing).

A successful test by a system administrator or QMPlus superadmin does not establish access for an ordinary reader.
