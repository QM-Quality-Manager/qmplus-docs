---
title: "Include an extra case handler"
linkTitle: "Your first rule"
description: "Set up a workflow rule for high-priority messages and compare it with a lower-priority example."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Rules", "Workflow rules", "Case handlers", "Priorities"]
preview_image: types.png
weight: 2
group: 0
---

A school reports a loose handrail that could cause an injury. When a reporter selects **High**, you want the safety coordinator to be available as an extra case handler. A routine message should follow the usual process.

## Name the rule and choose the action

1. Open [Rules](https://qmplus.app/module/admin/workflow-hub/rules) and choose **Workflow rules → Create workflow rule**.
2. Enter *High-priority deviations* as the title.
3. Choose **Message** under **Case type**. The **Rule type** list now offers the actions available for messages.
4. Choose **Extra case handlers**. In **Description**, write *Include the safety coordinator when handling high-priority messages.*

![Message selected with four available workflow rule types](types.png "Choose Extra case handlers to include another person in case handling. The rule title is for administrators.")

## Select a person

1. Under **Users**, choose **Select users**. Search for the safety coordinator and select the correct person.
2. Confirm the selection in the side panel, for example with **Select 1 user**. Check that the name appears under **Users**.
3. Leave **Roles** empty for this example. [Learn how roles and users differ](../rule-types/#roles).

![Separate controls for selecting users and roles in a workflow rule](people.png "The asterisk marks the required Users field. Selecting a role alone leaves that field empty.")

## Limit the rule before saving

Under **Case properties**, choose **Add filter → Priorities → High**. Check that **High** remains selected. The word “high” in the title has no effect on matching.

![High selected as the only priority under Case properties](priority.png "This example applies across forms and departments. Add another filter if only one form or school should qualify.")

**Save creates an active rule.** If you are practising, leave with **Back** and use the [saved order-form example](../simulate/#orders) instead. When you want the rule to operate, choose **Save**, look for the confirmation and find it in **Active**.

## Check the result

In **Test rules**, try **Extra case handlers**, **Message** and **High**. Look for your rule and the coordinator. Change only the priority to **Low** and run the test again. This rule should disappear. Other rules may still include the same person.
