---
title: "Update or deactivate a group"
linkTitle: "Changes and troubleshooting"
description: "Replace a member, retire a group and diagnose a missing group, disabled action or unexpected result."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["User groups","Administration","Membership","MCP"]
preview_image: "inactive.png"
weight: 7
group: 2
---

## Change a member {#edit}

Open [Groups](https://qmplus.app/module/admin/user/groups) and select the row. For **Specific users**, remove a name with **×**, choose **Select users** and add the replacement. For **Query**, check the [saved filters](../query/#verify) and the person’s department, type and role assignments.

![Existing group with two members and Update at the bottom](members.png "Removing someone from the member list leaves a separate administrator assignment intact.")

Choose **Update**, reopen the row and verify the result. If you are removing access, also check whether the person administers the group or qualifies through another allowed group. Review existing hearings and audits separately.

## Deactivate or reactivate {#status}

1. Check where the group is used. If a folder relies on this group alone, [change the folder assignment](../folders/#change) first if readers should keep access.
2. Under **Active**, find the correct row and choose **Deactivate** in the **Status** column. This changes the group’s status. The user accounts stay active.
3. Choose **Inactive** and search for the group. To use it again, choose **Activate** on the row, then check **Active** and the affected folders.

![Inactive filter with the status button on the earlier working group](inactive.png "An inactive group can be found again. The active group pickers no longer offer it.")

Deactivation leaves existing folder assignments in place. The inactive group stops qualifying readers. Reactivation can restore access through those same assignments.

## Troubleshoot a missing or locked group {#troubleshoot}

| Symptom | What to check |
| --- | --- |
| I can manage users but cannot see Groups | Check [permission 11200](../../../references/permissions/#role-11200) on the current account and user type. |
| A row has a lock and will not open | Check who is listed under [Group administrators](../administrators/). |
| The group is missing from a picker | Check active status, current department, group visibility and search text. A group can be visible but unavailable for [folder assignment](../folders/#change). |
| A group no longer saves | Keep the form open and check the administrator list and your access. If QM+ says the save succeeded but refresh failed, reload the list before trying to create it again. |
| A reader is missing one document | Check [every placement and parent folder](../access/#check). |
| The preview and the participants differ | Check [how participants were selected](../reviews/#recipients) and whether the group changed after creation. |

## If your organisation uses MCP {#mcp}

With [MCP enabled and connected](../../tokens-workspace/connect/), an authorised client can look up groups, compare explicitly selected members with current membership and create or update groups. Ask for **effective members** when you need the people who qualify now. A list of explicitly selected users cannot describe a query group. Directory access, group administration permissions and protected group rules still apply.
