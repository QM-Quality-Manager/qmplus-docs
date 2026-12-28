---
title: "Choose who gets notified"
linkTitle: "Notifications"
description: "Decide which events create notifications, who receives them and which delivery channels can be used."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Notifications", "Recipients", "Email"]
preview_image: recipients.png
weight: 9
group: 2
---

## Notify people when a case changes status

The caretaker wants to follow the repair. If the caretaker follows the case, you can include followers when the case changes status.

1. Open **Notifications → Recipients**.
2. Turn on **Case status transition** if it is off. Expand the row with the arrow.
3. Select **Followers** and the other groups you need. The example also includes **Case handler** and **Case approver**.
4. Review the task events separately. A newly created task may need a different audience from a completed task.
5. Select **Save changes** at the top.

![Case status transition enabled with three recipient groups selected](recipients.png "One of five events is enabled. Task events are still off.")

QM+ finds the people in each group on the case when the event occurs. Someone in several selected groups counts only once. If nobody follows the case, **Followers** adds no recipients. Document workflows also offer recipients such as document owners and editors.

## Check the channels

Under **Notifications → Policy**, find the event, such as a case changing status. Check in-app delivery and email separately.

![Notification policy with separate channel settings for each event](policy.png "You can inherit the organization’s setting for one channel and override the other.")

| Choice | Effect |
| --- | --- |
| Inherit tenant policy | Follow the organization’s setting for this event and channel |
| Default on | The channel starts out enabled |
| Default off | The channel starts out disabled |
| Disabled | The channel is unavailable for this event |

A locked setting is controlled by the organization. Some events support only certain channels. To remove a local override, choose **Inherit tenant policy** and save.

## If an email never arrives

Check the event and recipient group first. Then confirm the person’s role on this particular case, the channel policy and the recipient’s own notification settings. Also check **Do not send email on case transitions** under **General**.

A status change notification and an overdue reminder have separate settings. [Set up reminders](../case-settings/).
