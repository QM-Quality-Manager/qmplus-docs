---
title: "Assign system permissions to a user or user type"
linkTitle: "Assign system permissions"
description: "Choose who should receive a role, save it in the right place and check why a permission might be missing."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Permissions", "System permissions", "Users", "User types", "MCP"]
preview_image: "picker.png"
weight: 3
group: 1
---

Users and user types share the same role picker. The [system permission reference](../../../references/permissions/) lists each role’s name, ID and any required modules or features.

## Request module activation from QM+ {#modules}

**The QM+ team must enable some modules before your organization can use them.** Assigning a role determines who has access. It does not activate the module.

If a role is missing or the module is unavailable, look for **Feature** or **Module** in the reference. Contact the QM+ team to check whether the module is active or to request activation. Include your organization’s name, the module or feature name and the permission ID. If two features are listed, include both.

Once the module is active, reopen the role picker and check that the right user or user type has the role.

## Choose where to assign the role {#where}

| Who needs access? | Where to open **Configure permissions** |
| --- | --- |
| Alex alone | [Users](https://qmplus.app/module/admin/user-management/users) → Alex’s profile → **Types & Permissions** → **Permissions** |
| Everyone working as *Report reader* | [User Types](https://qmplus.app/module/admin/user-management/usertypes) → *Report reader* → **Overview** → **Permissions** |

A user type can be assigned in different departments. Check [Sam’s department and type](../../users/access/#assign) before changing settings shared with other readers. Changing the system roles on a user type requires [System administrator](../../../references/permissions/#role-9).

## Select and save {#select}

1. Choose **Configure permissions** and select **System**. Use **Custom** for [roles your organization created](../custom/).
2. In **Search roles**, enter part of the name or the numeric ID. Choose a matching group. The count beside a group shows how many roles in that group are selected.
3. Read the effect and use **Details** where available. To grant access, check that the role has no **Removes access** label. For example, selecting [ID 10800](../../../references/permissions/#role-10800) hides the administrator overview.
4. Select or clear the role. Clearing the search keeps your selections. Check the total across groups, then choose **Save** in the dialog.
5. On a user profile, check any department selectors beside the assigned roles. For example, [ID 50](../../../references/permissions/#role-50) routes unassigned messages. Save the profile or user type itself.

## Example — connect an MCP client {#mcp}

Alex needs an AI client to work with QM+ data. Look up [Can use MCP services, ID 1904](../../../references/permissions/#role-1904). If MCP is unavailable, ask the QM+ team to check **MCP** for your organization and mention **ID 1904**. For Alex alone, assign the role on Alex’s profile. The permission to administer API tokens (ID 171) serves a different purpose.

![Select Roles with one match for ID 1904 under AI Features](picker.png "Search for 1904 to find the MCP role. Check the group and selection count before saving.")

Follow [Connect an MCP client](../../tokens-workspace/connect/#connect-an-mcp-client) to configure the client. Check the account, department and user type attached to the token. The client can work only with data and actions available to that account.

## Check the result {#verify}

- Reopen the edited profile or type. In [Role associations](../associations/), compare **Direct assignment** with **Via user type**. A role removed from one source can still come from another.
- If a role is missing, clear the search, select **System** and [check module activation](#modules). Reserved roles are listed for identification only.
- If a menu is visible but the action is missing, check the action itself. For instance, [viewing actions](../../../references/permissions/#role-10904), [processing them](../../../references/permissions/#role-160) and [closing them](../../../references/permissions/#role-10907) use separate roles. Also check the active type’s [case filters](../../user-types/filters/#cases).
