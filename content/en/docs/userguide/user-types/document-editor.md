---
title: "Create a document editor user type"
linkTitle: "Document editor type"
description: "Give editors access to manage folders and work on document cases. Assign one editor, check a working copy and keep publication a separate decision."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["User types", "Document editor", "Permissions", "Documents Manager", "Document library", "Workflows"]
search_terms: ["document administration", "edit documents", "folder permissions", "document access", "publish", "editor assignment"]
preview_image: "editor-permissions.png"
audience: "admin"
tutorial: true
weight: 4
group: 2
---

Alex maintains the *Safety procedures* folder and updates *Stair inspection*. Another person handles publication. Give Alex the tools to manage folders, edit a working copy and follow the document through its workflow. Then connect Alex to this specific procedure so it appears in the [editor dashboard](../../user-type-dashboards/document-editor/).

## Create the type {#create}

1. Go to **Admin → Users & Departments → [User Types](https://qmplus.app/module/admin/user-management/usertypes)**. Choose **All** and search for *Document editor*. If you find a match, check its department and existing users before changing shared permissions.
2. For a new type, choose **Create**. In **Overview**, enter *Document editor* under **Name** and *Maintains folders and edits procedures* under **Description**. Use the language flag to add *Dokumentredaktør* in Norwegian if needed.
3. Choose the **Department** where the type should be available. Keep **Dashboards** as the **Default starting page**. You will build the shared dashboard after saving the type.

![New Document editor type with its description, department and default starting page](document-editor-type.png "The starting page opens the dashboard section. The permissions below give Alex access to it.")

## Choose seven system permissions {#permissions}

Under **Overview → Configure permissions → System**, search for one name or ID at a time. Check the full name before selecting a result. A search for *7* can match longer IDs. Clear the search between selections.

| Select for this example | What Alex uses it for |
| --- | --- |
| [Access Admin (14)](../../../references/permissions/#role-14) | Open the administration menu. Each workspace has its own access check. |
| [Access Administer Documents (7)](../../../references/permissions/#role-7) | Open Documents Manager to work with folders and documents. |
| [Documents (12)](../../../references/permissions/#role-12) | Open the Documents section as a reader. |
| [Access document library (10600)](../../../references/permissions/#role-10600) | Browse library folders and processes together with Documents (12). |
| [Document Cases (234)](../../../references/permissions/#role-234) | Find an existing document case in the archive. |
| [Process document (163)](../../../references/permissions/#role-163) | Work on the document at a step the workflow allows Alex to handle. |
| [Dashboards (123)](../../../references/permissions/#role-123) | Open the shared dashboard as a reader. |

Choose **Save (7 selected)** if you started with an empty type. Check the names on the overview, then choose **Save** at the top to save the user type itself. Reopen *Document editor* under **Active**.

![The seven selected system permissions on the Document editor overview](editor-permissions.png "The first Save applies the selection. Use Save at the top to store the user type.")

**Who publishes?** This example leaves [Close documents (10908)](../../../references/permissions/#role-10908) with the publisher. Review it separately if the editor also closes the workflow and publishes. Check Alex’s [individual permissions](../../users/access/#direct) as well. Leaving a permission off the type does not remove a separate grant.

The example also leaves out [See all documents (62)](../../../references/permissions/#role-62). If one folder is missing, check its access settings first. Where a permission depends on a module, [the QM+ team enables that module](../../permissions/assign/#modules) for your organisation.

## Assign the type and the procedure {#assign}

1. Open Alex in [Users](https://qmplus.app/module/admin/user-management/users). Choose **Types & Permissions → Assign types**. Use an empty row or **Add department**. Pair the department with *Document editor*, keep existing assignments and save. Reopen the profile to [check the pairing](../../users/access/#assign).
2. As someone who can edit the test procedure, open [Archive → Documents](https://qmplus.app/module/case/document) and find *Stair inspection*. In the document case overview, select **Editors**. Add Alex, keep the other editors and save the selection. Reopen the case and check the names.
3. Check who is responsible for the next revision. Leave that assignment with the intended reviewer. In this example Sam reviews *Stair inspection* and Alex edits it.

The **user type** gives Alex a set of permissions in a department. **Editors** identifies the people working on this document. The dashboard uses that list for the personal editing queue.

## Test a working copy as Alex {#test}

Use a test procedure in a folder Alex should manage. Have Alex select the correct department and *Document editor* as the active type.

1. In **Admin → Documents → [Documents Manager](https://qmplus.app/module/admin/documents-hub/documents)**, select *Safety procedures*. Verify its path and open **Configure** to check the folder. Leave the settings unchanged. If this folder alone is missing, check its parent and [allowed user groups](../../user-groups/folders/#apply).
2. Find *Stair inspection* and open the existing document. In an editable [working copy](../../document-lifecycle/author/#check), change a test heading, save and reopen the same revision. If it is read-only, check the selected version, folder access and current workflow step.
3. Ask a reader to open the published procedure from the library. They should still see the previous heading until the new version is [published](../../document-lifecycle/publish/). Stop the test before publication.

Next, [build the dashboard for this saved type](../../user-type-dashboards/document-editor/). Use *Stair inspection* to check the first row in Alex’s queue.
