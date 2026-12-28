---
title: "Use the workflow on a form"
linkTitle: "Connect and test"
description: "Connect a message workflow to the correct form type and check the result from a case handler’s perspective."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Form types", "Messages", "Testing"]
preview_image: form.png
weight: 13
group: 3
---

## Trace the connection

A form has a **form type**. The form type selects the **workflow** that new reports follow. Saving a workflow in the designer alone does not attach it to any form.

**Example.** The *Report a school building fault* form uses the *Building defects* form type. On *Building defects*, select the *Deviation handling* workflow.

> Several forms can share a form type. Check which forms share it before changing the link. A separate form type and test form are useful for practice.

## Select the workflow

1. Open **Admin → Workflows & Rules → Workflows**. Find *Deviation handling* under **Active** and confirm the type is **Message**.
2. Go to **Admin → Forms & Data → Form Types**. Open the form type used by the test form.
3. Under **Workflow**, choose *Deviation handling* and select **Save**.
4. Check the **Workflow** column in the form type list. Open the form under **Forms** and verify that it uses the intended form type.

![Workflow selector in the form type editor](form.png "Only message workflows appear here. An Action workflow is selected on a message transition.")

## Try a new report

Use a test form and test recipients. Submitting a report can send real notifications and create tasks or actions. Give the report an identifiable title such as *Test – loose handrail*.

| What to do | What to check |
| --- | --- |
| Submit the report | The status is New when early handling is off |
| Open the case as a handler | Start review is available |
| Select Start review | The case moves to In review without a dialog |
| Select Close case | The status becomes Closed and the change appears in status history |

## Check the extensions

Use a fresh report for each alternative. [Try rejection, corrective action and reopening](../examples/). Check who actually received a notification as well as whether the event is enabled.

If the case takes an unexpected path, note the form, form type, current status and action you selected. [Find the cause in troubleshooting](../troubleshooting/).
