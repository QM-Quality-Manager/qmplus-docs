---
title: "Open General settings and check your access"
linkTitle: "Access and scope"
description: "Find the shared settings, check your permissions and plan how to confirm a change."
date: 2026-12-29
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
tags: ["General preferences","Administration","System permissions"]
preview_image: "overview.png"
weight: 1
group: 0
---

## Find the right page {#where}

Open **Admin → Preferences** and choose **General** in the second column. The heading is **General settings**. [Open General in QM+](https://qmplus.app/module/admin/preferences/general).

![Preferences with General selected and company details in the middle column](overview.png "Look for Company details at the top. Scroll down in the settings area for user search, time zone and email.")

The menu can show extra tabs such as **Integrations** and **Error Logs**, depending on your organisation and access. Stay on **General** to follow this guide. To find the MCP server address, see [Connect an MCP client](../../tokens-workspace/connect/#connect-an-mcp-client).

The organisation that you signed in to owns these settings. Switching the department in the navigator does not limit the change to that department. For example, changing outgoing email while viewing *North School* also affects *South School* in the same organisation.

![User search, Default timezone and Email sending for tenant at the bottom of General](defaults.png "Scroll down in General to check these three settings. Your organisation may use different defaults.")

## Who can make changes? {#access}

| Task | Permission to check |
| --- | --- |
| Open **Preferences** from the menu | [Settings (33)](../../../references/permissions/#role-33) |
| Save the organisation’s settings | [System administrator (9)](../../../references/permissions/#role-9) |

You may be able to edit fields on screen even if the server will refuse the save. If you only have menu access, tell your system administrator which field to change, the current value and the intended result. [Check a user’s permissions](../../users/access/).

## Plan a check before you edit {#plan}

1. Note the current value and the outcome you want. To change only the welcome text, leave the padlock beside **Company login name** closed.
2. Decide where to verify the result. A new sign-in, a newly opened user picker and a freshly generated export each check a different setting.
3. Review any edits made on other Preferences tabs in this window. **Save changes** submits the shared settings together. Switching tabs can leave edits pending.

If **Company details** is missing but **Login title** is visible, the current installation may not supply editable company details. Ask your QM+ contact about that section. The title field changes only the heading.
