---
title: "Choose who can manage a group"
linkTitle: "Group administrators"
description: "Protect the group, check who can make changes and distinguish an administrator from a participant."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["User groups","Permissions","Membership"]
preview_image: "admin.png"
weight: 3
group: 0
---

## Protect a group {#protect}

Suppose several people can administer groups, but only Alex and a colleague should change *Safety team*.

1. Open the group and select **This group has administrators**. The first time protection is enabled, QM+ includes the original creator as the first administrator when available. On a new group this is you.
2. Under **Group administrators**, choose **Select users**. Add the colleague and check the names in this lower list. If the original creator is unavailable, choose an administrator yourself.
3. Choose **Update** on an existing group or **Create** on a new one. Check the padlock beside the name. The lock identifies a protected group even when you can edit it.

![Members listed above the administrator option, with Alex in the lower list](admin.png "Alex and Sam are members. Only Alex appears in Group administrators in this example.")

## Who can do what? {#roles}

| Task | What matters |
| --- | --- |
| Edit a group without administrators | Group administration permission. The creator has no exclusive right to edit it. |
| Edit, activate or deactivate a protected group | The person normally needs both [Administer user groups (11200)](../../../references/permissions/#role-11200) and a place on the administrator list. |
| Meet a folder’s group requirement | Active members and named administrators of an active group can meet that requirement. Other folder and document checks still apply. |
| Receive a hearing or audit as a group participant | The person must be included by the participant selection. Being a group administrator alone does not include them. |
| Add or remove groups on a folder | The folder editor has [separate assignment rules](../folders/#change). |

System administrators and QMPlus superadmins can manage protected groups and bypass folder group requirements. To see the ordinary reader’s experience, check with someone who has neither override.

## Hand over the group {#handover}

Add the next administrator and check that they have the permission to manage groups. Save before removing yourself if you want to confirm that they can open the group. To keep protection, leave at least one administrator selected.

Clearing **This group has administrators** or removing the last administrator turns off protection. Check the option before saving. This can change who may edit the group, assign it to a folder or meet a folder requirement through administrator status.
