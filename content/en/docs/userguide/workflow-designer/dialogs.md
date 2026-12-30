---
title: "Ask for a reason when rejecting a case"
linkTitle: "Dialogs and fields"
description: "Show a required text field on Reject while letting Start review continue without a prompt."
date: 2026-12-28
lastmod: "2026-12-30"
last_reviewed: "2026-12-28"
search_terms: ["Rejection", "Reject a case"]
tags: ["Workflow designer", "Dialogs", "Required fields", "Rejection"]
preview_image: dialog.png
weight: 7
group: 1
---

## Create the dialog

You need the statuses *New* and *Rejected*. [Add Rejected](../statuses/) if it is missing.

1. Go to **Structure → Dialogs → Create dialog**.
2. Enter *Reason for rejection* in **Dialog name**.
3. Choose **Add field**. Enter *Why is the case being rejected?* in **Field name**.
4. Select **Textarea** under **Field type** and turn on **Required**.
5. Check the preview and select **Save changes** in the editing panel.

![Dialog with a single Textarea field and Required enabled](dialog.png "The field name is the question. Required applies to this field only.")

## Attach it to one transition

1. Open **Structure → Transitions**. Choose **Create transition**, or use the pencil if *Reject* already exists.
2. Enter *Reject*. Choose *New* as the source and *Rejected* as the destination.
3. Under **Dialog**, choose *Reason for rejection*. Save the transition and any workflow changes.
4. Look for its name in the **Dialog** column on the *Reject* row. *Start review* should still show a dash.

![Reject with Reason for rejection selected under Dialog](attach.png "Adding a dialog to the list alone does not display it during a transition.")

## Check what the handler sees

![Preview of a mandatory reason with Cancel and Apply controls](preview.png "The preview shows how the question will appear to the handler.")

Try *Reject* on a test report in *New*. Leave the reason empty and try to finish. Then enter *The fault was reported earlier* and complete the transition. Expect *Rejected*. Choosing **Cancel** instead should leave the case in *New*.

## Match the field to the task

- Use text, a number or a date to collect a value. A **Textarea** gives space for an explanation.
- Choose **Comment (Notification)** for a comment. Check who can read it, whether the author can change visibility and whether extra recipients can be notified.
- When creating an action, **Action Name** and **Task Assignment Setup** apply to the new action. **Perform Task** applies to the current task.

Editing a shared dialog affects every transition that uses it. Create a separate dialog if only one transition should change.
