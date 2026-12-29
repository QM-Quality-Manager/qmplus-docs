---
title: "Connect a shared mailbox"
linkTitle: "Connect a shared mailbox"
description: "Set up incoming mail and the return address for replies from the same mailbox."
weight: 1
group: 0
tags: ["Incoming mail and triage", "Mail", "Configure shared IMAP"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Mail in QM+](https://qmplus.app/module/admin/preferences/integrations). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

## Configure shared IMAP {#steps}

1. Open **Integrations → Mail** and select the mailbox configuration or add one. Choose shared IMAP and give it a name that identifies the mailbox, such as Service desk.
2. Enter the IMAP host, port, authentication method, credentials and TLS setting supplied by the mailbox administrator. The initial port is 993. Check the actual server settings before saving.
3. For replies, check the sender address, SMTP host, port and implicit TLS setting. The SMTP port initially shows 587. Use [Email preferences](../../case-preferences/email/) for general outgoing notifications.

## Check the result {#check}

Save, reopen the mailbox and check a known incoming message. If mail arrives but replies fail, check SMTP and sender access. If mail goes to a QM+ tenant address, follow [Inbound email](../inbound/).
