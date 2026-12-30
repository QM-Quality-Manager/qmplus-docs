---
title: "Give leaders and employees access to reading lists"
linkTitle: "Access and permissions"
description: "Choose the permissions for reading, confirming, building lists, publishing, reporting and following up in the right department."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Reading lists", "User types", "Permissions", "Department scope"]
search_terms: ["Reading roles", "11100", "11101", "11102"]
preview_image: "permissions.png"
audience: "admin"
weight: 2
group: 0
---

**QM+ must enable Reading Lists for your organisation.** If the module is unavailable, [check activation](../../permissions/assign/#modules) before changing user types. Choose permissions for the work each person will do.

## Find the eight entries in the picker {#roles}

Open the [user type](../../user-types/permissions/) or an [individual user](../../users/access/#direct) and choose **Configure permissions → System**. Search for *1110*. Check the full name and ID on each match.

![System role search for 1110 with the Reading Lists group selected](permissions.png "Select the relevant permissions, save the selection and then save the user or user type.")

| Task | Permission |
| --- | --- |
| Open Reading lists under [Admin (14)](../../../references/permissions/#role-14) | [11100 · Access Reading Lists administration](../../../references/permissions/#role-11100) |
| See personal assignments | [11101 · View own reading assignments](../../../references/permissions/#role-11101) |
| Confirm a document after reading | [11102 · Confirm own reading](../../../references/permissions/#role-11102) |
| Build and edit drafts | [11103 · Manage reading lists and sections](../../../references/permissions/#role-11103) |
| Release the list to readers | [11104 · Publish reading lists](../../../references/permissions/#role-11104) |
| Review progress and individual details | [11105 · View reading status](../../../references/permissions/#role-11105) |
| Download a report | [11106 · Export reading evidence](../../../references/permissions/#role-11106) |
| Follow up by email | [11107 · Send reading reminders](../../../references/permissions/#role-11107) |

## Try two user types {#test}

**Employee** opens [My reading](https://qmplus.app/module/my-reading) using their own account. To reach it through the dashboard they need [Dashboards (123)](../../../references/permissions/#role-123). Check a known assignment and open its document.

**11101 and 11102 appear in the permission picker.** In this version, personal reading follows the signed-in user. Removing these two entries does not switch off personal viewing or confirmation. Document access still applies. The reader must confirm in their own session. An administrator acting as that reader cannot confirm for them.

**Team leader** uses 14, 11100, 11103, 11104 and 11105 in the [school example](../build-list/). Include 11107 for scheduled or manual email follow-up. CSV export requires 11105 and 11106.

Permissions 11103–11107 apply in the active department and its subdepartments. They need no separate department assignment. Check the [active user type and department](../../users/access/#assign) if a leader can open a list but an action is missing.
