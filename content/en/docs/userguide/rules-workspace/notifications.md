---
title: "Notify someone when a case opens or closes"
linkTitle: "Notifications"
description: "Choose the event and recipients, then check whether the intended person matches the notification rule."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Rules", "Notification rules", "Notifications", "Case handling"]
preview_image: notification.png
weight: 5
group: 2
---

The caretaker wants to know when the handrail case closes. The case handler will continue to manage the repair. A closure notification lets the caretaker follow the outcome without assigning them the case.

## Choose the event

1. Open **Notification rules → Create notification rule**.
2. Enter *Notify on closure* and select **Message** as the case type.
3. Choose **Notify about closing case** for the caretaker. Use **Notify about new case** if the person needs to know when the report first arrives.

![The notification editor with two rule types for closing a case or creating one](notification.png "Each rule has one event. Use separate rules if both events need a notification.")

## Choose who receives the notice

1. In **Description**, record why the caretaker needs the notice.
2. Choose **Select users**, select the caretaker and confirm the selection in the panel. Check the name under **Users**.
3. Under **Case properties**, add the school's department and the form used for building faults. Add a priority only if you want to exclude some reports.
4. Review the event, recipients and filters. Choose **Save** when you want the new rule to be active.

## Check the recipients

In **Test rules → Simulate Message Entry**, the equivalent choices are **Notify close case** and **Notify new case**. Run the closure test with **Message**, the same department and the same form. Check the matching rule and the recipient.

The simulation does not send a notice. A match confirms the selection of recipients. If someone reports a missing notice, also check whether the case actually closed and which notification settings apply to that person.
