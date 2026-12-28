---
title: "Set deadlines and follow up overdue cases"
linkTitle: "Case settings"
description: "Schedule reminders, decide who handles a delay and choose how much of a case followers can see."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Case settings", "Deadlines", "Escalation", "Followers"]
preview_image: due.png
weight: 10
group: 2
---

## Set a due date and reminder

Open **Case settings**. In this example the team has seven days to handle a report. Once it is overdue, you want a reminder every morning.

1. Under **Due Dates & Reminders**, enter *7* in **Number of days before overdue**.
2. Select a daily reminder email frequency and set the time to *08:00*.
3. Select **Save changes** at the top. Check the calculated due date on a new test report. A manually selected date can differ.

![Fields for the number of days, reminder frequency and time](due.png "Days determine the deadline. Frequency and time control reminders after it passes.")

## Escalate an overdue case

A reminder prompts the person handling the case. Escalation brings in others when the case remains unresolved.

![Escalation controls for hours overdue, strategy, time and repeat interval](escalation.png "Check the units. The deadline uses days and the waiting time after the deadline uses hours.")

In the view with **Escalation strategy**, enable escalation and set how many hours to wait after the deadline. Choose the direct supervisor, for example. Check that the handler has a manager on record. The user type and role options narrow down who receives the escalation.

Set the time of day and the hours until the next escalation. With a 24-hour delay, a full day must pass after the deadline before the case qualifies. The scheduled run time may make delivery later. If your screen offers an escalation route selector, check which route the workflow uses.

## When the handler changes

![Department behavior when a different case handler takes over](handler.png "Choose whether to move the case, leave it in place or ask the user.")

Should the school retain the case when someone in facilities takes over? Choose to keep the current case department. If responsibility moves with the new handler, select the option to move the case. If it varies, choose to ask each time.

## Decide what followers can see

![Comments and followers with a default for comment recipients and an access level](followers.png "Receiving notifications does not necessarily give someone access to case details.")

Under **Comments & Followers**, choose whether people notified in a comment should be added as followers by default. The author can change the choice for each comment.

| Access level | Access granted by following |
| --- | --- |
| Notifications only | Notifications without case details |
| Message access only | The original report |
| Read only | Case details without editing |
| Full access | The same viewing and editing access as a participant |

Save at the top. Also check the form, which can override workflow defaults for followers. [Choose which events notify followers](../notifications/).
