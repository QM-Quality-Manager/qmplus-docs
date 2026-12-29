---
title: "Change company details and the login name"
linkTitle: "Company details"
description: "Choose the right name, use the padlock and check what people must enter after a rename."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["General preferences","Sign-in","Administration"]
preview_image: "company.png"
weight: 2
group: 0
---

## Choose the field {#fields}

Open **General → Company details**. In this example, staff enter *demokommune* at sign-in and the organisation’s display name is *Demokommune*.

![Company details with the login name locked, a display name and a description](company.png "The two starred fields are required. The padlock protects the name staff type at sign-in.")

| Field | What you can change |
| --- | --- |
| **Company login name** | The name entered under **Organization**. Required, up to 200 characters. It must be unique even when differences in capitalisation are ignored. |
| **Company display name** | The heading used when [Login title](../login/) is empty. Required, up to 200 characters. |
| **Company description** | Optional context, such as *Shared workspace for municipal schools*. Clear it to remove the description. Maximum 2,000 characters. |

QM+ removes leading and trailing spaces from these three fields. Use plain text without control characters such as embedded tabs or line breaks. The sign-in service can return the description before anyone signs in, so keep private details out of it.

## Update the display name only {#display}

Enter the new **Company display name** and leave the padlock closed. Check **Login title** below. If a custom title is set, that text will still appear at sign-in. Clear the title if you want the new display name to show. Choose **Save changes** and [check the heading](../login/#verify).

## Change the name staff enter {#rename}

**After a successful rename, the old company name no longer works.** Links that identify the organisation by its tenant ID keep the same ID. A successful visit through one of those links does not test the new name.

1. Tell staff the new name and when to start using it. Identify any instructions that still give the old name.
2. Choose the closed padlock, **Unlock company login name for editing**. Replace *demokommune* with the intended name, here *demoby*.
3. Check spelling and review the display name and title separately. Closing the padlock again keeps the text you typed. To abandon the rename before saving, restore the previous text or reload the page to discard the pending edits.
4. Choose **Save changes**. Reopen General and check the saved value. If you see a warning, [check what was saved](../save/#errors) before telling staff to switch.

![Unlocked company login name with demoby entered and the original display name unchanged](renamed.png "The open lock allows typing. The display name still says Demokommune.")

## Verify a rename {#verify}

Keep your current session open. In a separate private window, start at the **Organization** prompt, enter the new name and choose **Next**. Check that you reach the intended organisation. Update any instructions that refer to the old name. Reverting a saved rename requires another rename and the same availability check.
