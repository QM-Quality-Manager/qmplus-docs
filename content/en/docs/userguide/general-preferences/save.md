---
title: "Save changes and recover from a warning"
linkTitle: "Save and verify"
description: "Check the saved values, find the reason for a disabled button and recover when only some changes are confirmed."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["General preferences","Administration","Sign-in","MCP"]
preview_image: "save.png"
weight: 7
group: 2
---

## Save and verify {#verify}

1. Review the fields you changed, including pending edits on other tabs that use the shared save button. The button applies to the shared form even when you have scrolled to its last field.
2. Choose **Save changes** at the bottom of the Preferences menu. Wait for the brief confirmation and the saved values to reload.
3. Reopen General. Compare the values with your notes, then check the result where users see it. For example, [open a new user picker](../search/#example) or [check the sign-in heading](../login/#verify).

![Save changes at the bottom of the navigation beside the outgoing email switch](save.png "Save changes also applies to fields above the visible area.")

## Save changes is disabled {#disabled}

Wait for loading to finish. If you have been editing **[Security settings](https://qmplus.app/module/admin/preferences/security) → API token lifetime**, look at **Maximum lifetime (months)**. With **Limit lifetime** selected, you need a positive whole number of months. An invalid value keeps the save button disabled even after you return to General.

![Limit lifetime selected with the required month count empty and a validation message](invalid.png "Restore the intended positive whole number of months. Keep the existing policy if you only meant to edit General.")

If you did not intend to edit this policy, note your intended General changes, reload the saved settings and reapply just those changes. If you can click the button but the save fails, [check your access](../open/#access).

## Read the warning before retrying {#errors}

**Reload saved preferences (discards edits)** replaces the draft with the saved values. First note the edits you want to keep. A reload cannot undo changes that have already been saved.

| Warning | What to do |
| --- | --- |
| Invalid name or description | Check the [required fields, lengths and pasted text](../company/#fields). |
| Company login name already in use | Choose another name. Changing capitalisation alone will not make it unique. |
| Existing company login names conflict | Ask your QM+ contact to resolve the existing conflict before renaming. |
| Company details have changed | Reload and compare the latest company details. Reapply only the changes still needed. |
| Other preferences were saved | Check the other preferences and company details separately as described below. |
| Changes could not be confirmed | The save or the refresh may have failed. Check the stored values before trying again. |

![Warning that the chosen company login name is already in use, with the reload action](duplicate.png "A name conflict concerns the sign-in name. Changing the display name will not resolve it.")

## Recover from a partial save {#partial}

Suppose you changed the login name and the user search default together. QM+ can save the search setting before confirming the company details.

![Warning that other preferences were saved but company details could not be confirmed](partial.png "Use the reload action before deciding which changes to repeat.")

1. Note the intended values, then reload the saved preferences.
2. Check both **Company login name** and **Search all departments by default**. If the search setting is correct, leave it in place.
3. Correct only the missing change. Verify the name from the **Organization** prompt before announcing a rename. If the warning persists, give your QM+ contact the time, the field names and the warning text.

## If you use MCP {#mcp}

With [MCP connected](../../tokens-workspace/connect/), a system administrator can ask an authorised client to read the login title, search default, time zone and outgoing email setting. An unset value can mean that a default applies. Ask for a preview before applying a change. The client uses the current revision and a reason for the update. Company identity fields are outside this preferences operation. Use [Company details](../company/) for a rename.
