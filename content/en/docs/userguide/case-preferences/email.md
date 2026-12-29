---
title: "Test outgoing email"
linkTitle: "Test outgoing email"
description: "Distinguish the shared mail switch from custom SMTP delivery and event settings."
weight: 4
group: 0
tags: ["Case settings and notifications", "Email", "Check delivery with a test address"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Email in QM+](https://qmplus.app/module/admin/preferences/email).

## Check delivery with a test address {#steps}

![Email settings with the outbound mail tab and SMTP fields](email.png "Check the selected tab before editing. The custom SMTP switch belongs to outbound email.")

1. First check [General → Email sending for tenant](../../general-preferences/email/). Then open **Email** and select outbound email if you see separate tabs. For receiving messages, see [inbound email](../../email-inbox/inbound/).
2. If your organisation uses its own mail server, select **Use custom SMTP**. Enter the host, port, STARTTLS option and credentials supplied by the mail administrator. Set the sender name and email address that recipients should recognise.
3. Add extra SMTP properties only where the provider specifies them. Use a test mailbox and a recognisable subject such as *Delivery check 10:15*. **Send test message** sends real email. Check the inbox and sender.

## Check the result {#check}

Review pending preferences and save. Reopen Email to verify the settings. A delivered test confirms that delivery path. For a missing overdue reminder, also check the deadline, reminder schedule and [notification policy](../policy/).
