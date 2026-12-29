---
title: "Set a starting status by category"
linkTitle: "Starting status"
description: "Use a form, a workflow status and one or more categories to choose where a new message starts."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Rules", "Workflow rules", "Statuses", "Categories"]
preview_image: status.png
weight: 6
group: 2
---

Suppose a report about ergonomics should go straight to review. A status rule sets the initial position of a new message in the form's workflow. Existing messages keep their current status.

## Find the status on the form

1. Choose **Workflow rules → Create workflow rule**. Enter *Ergonomics review*.
2. Select **Message → Override case status when category selected**. The editor switches to a form and status selector.
3. Select the **Form**. In the example it is *HMS Report*.
4. Choose **Case status** from the workflow linked to the form. Here, *Under behandling* means *In progress*. Your organization supplies the status names.

## Select individual categories

Choose **Configure** beside **Categories**. Find the group, for example *HSE areas*. Expand the row showing its category count and select *Ergonomics*. Selecting the group itself can select all its entries. Check the count before confirming the selection in the side panel.

![HSE areas expanded with Ergonomics checked and one selected](groups.png "One selected category limits the rule to Ergonomics. Check the other boxes if the count is higher than expected.")

Back in the editor, check **Selected Category Groups** and **Selected Categories** separately. If you change the form, choose the status and categories again.

![HMS Report with Under behandling as the case status and Ergonomics as the selected category](status.png "Read the rule from top to bottom. A new HMS Report in Ergonomics should start in Under behandling.")

## Verify the saved result

Choose **Save** when you want the rule to take effect. Check for a save confirmation, then reopen the rule to verify the form, status and categories. **If Save gives no confirmation**, see [the status rule checks](../troubleshooting/#status).

In **Test rules**, select the status override rule type. Choose **Message**, the form and the same category. Check the workflow and status shown in the result. Repeat with a different category. This time the specific rule should be absent. A status rule can return a result with zero matching users.
