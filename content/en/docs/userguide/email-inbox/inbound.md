---
title: "Trace an incoming email"
linkTitle: "Trace an incoming email"
description: "Find out whether an email reached the tenant inbox or followed a reply route."
weight: 2
group: 0
tags: ["Incoming mail and triage", "Inbound email", "Look up one delivery"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Inbound email in QM+](https://qmplus.app/module/inbound-email). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

For setup, [check the tenant inbox address and verified reply settings](../../inbound_email/).

## Look up one delivery {#steps}

![Inbound email with one handrail report marked for review](screen-inbound.png "Match the time, sender and subject in Recent deliveries before opening the row.")

1. In **Preferences → Email**, open the inbound settings. The tenant inbox switch determines whether new messages to the tenant address are accepted. Existing deliveries remain available to administrators when it is off.
2. Open **AI → Inbound email**. Filter by exact sender address, state or route type. Open the subject that matches the time of receipt. Check **Tenant alias** or **Reply route**, then the latest outcome and processing history.
3. For an unmatched reply, check the matching user, current comment access and the text proposed for review. **Release** returns quarantined mail for review. For a retryable failure, check earlier outcomes before using **Retry**.

## Check the result {#check}

Follow the authorised link to the resulting comment or record. If AI triage is wanted, an administrator selects an eligible actor, reviews the provider disclosure, accepts it and enables the permitted outcomes. Check the [proposal](../triage/) separately.
