---
title: "Trace a missing notification"
linkTitle: "Trace a missing notification"
description: "Check the event, channel, overrides and recipient before changing the organisation’s policy."
weight: 2
group: 0
tags: ["Case settings and notifications", "Notification policy", "Follow one overdue message"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
search_terms: ["Why didn't I get a notification", "Missing notification"]
---

[Open Notification policy in QM+](https://qmplus.app/module/admin/preferences/notification-policy).

## Follow one overdue message {#steps}

![Notification policy with the Defaults and Events tabs](policy.png "Check the defaults first, then open Events for an individual notification.")

1. Open **Notification policy → Defaults**. Compare **Default on**, **Default off** and **Disabled**. The first two set a starting choice. Disabled turns off delivery. Check separately whether workflows, forms or users can change the choice.
2. In **Events**, find **Case overdue**. Read across to **Email**. An inherited value uses the applicable default. Selecting inheritance again removes this specific override. An unsupported combination cannot deliver a notification.
3. Check whether the person who triggered the event is excluded. Compare [workflow recipients](../../workflow-designer/notifications/), the form’s notifications and the recipient’s own choices. New, changed, completed and cancelled tasks normally start with delivery off.
4. Save changes. Check one new event with a different test recipient. If in-app notifications arrive but email does not, check [outgoing email](../email/) and the recipient’s address.

## What the default means {#defaults}

| Default | Effect |
| --- | --- |
| Default on | Delivery starts on. Check for an allowed override. |
| Default off | Delivery starts off. Check whether this event and channel can be turned on. |
| Disabled | Delivery is off. Changing the recipient’s own preference will not restore it. |

## Check the result {#check}

**Reset policy takes effect immediately.** It removes organisation defaults and event/channel overrides while retaining the triggering-user setting. To correct one event, change its row instead.
