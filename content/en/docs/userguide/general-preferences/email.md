---
title: "Control outgoing email and trace missing reminders"
linkTitle: "Outgoing email"
description: "Distinguish routine email from account messages and check recipients, notification rules and delivery settings."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["General preferences","Email","Notifications","Administration"]
preview_image: "email.png"
weight: 6
group: 1
---

## Check the organisation-wide switch {#switch}

Scroll to **Email sending for tenant** at the bottom of **General**. The tenant is the entire organisation you signed in to. A change affects all departments.

![Email sending for tenant with the switch on](email.png "On allows routine email. The event, notification rules and recipient still determine which messages are sent.")

- **On** allows routine email such as overdue case notices and activity reminders. QM+ still needs an eligible event, a recipient and a working delivery method.
- **Off** stops routine sending through this setting. If the issue involves only one person or one workflow, check the narrower settings below before changing it for everyone.

**Some account messages can still arrive when this switch is off.** Password reset messages and sign-in codes sent by email can bypass it. Receiving a code tells you little about whether an activity reminder can be sent.

## Change and check {#check}

1. Note the current position. Change the switch only if the intended behaviour applies across the organisation.
2. Choose **Save changes**. Reopen General and check the saved position.
3. Check the next expected routine message with an intended recipient. Record the event, the time and who should have received it. Turning email back on does not guarantee delivery of earlier missed reminders.

## Trace a missing email {#missing}

| What happened? | Where to check next |
| --- | --- |
| Several departments stopped receiving routine mail | Check this switch, then [Email](https://qmplus.app/module/admin/preferences/email) if your organisation uses its own outgoing mail server. |
| One kind of notification is missing | Check [Notification policy](https://qmplus.app/module/admin/preferences/notification-policy), the [workflow](../../workflow-designer/) and any [notification rules](../../rules-workspace/). |
| One person is missing a reminder | Check their account address, [personal notification choices](../../user_preferences/) and junk folder. For an activity, check [who is included](../../activities/participants/#check). |
| A sign-in code arrived but an overdue notice did not | Check the routine email switch and the event separately. The two messages take different paths. |

This switch controls outgoing email. Incoming mail processing and the credentials of a custom mail server have separate settings.
