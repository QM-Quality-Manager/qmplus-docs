---
title: "Investigate a failed integration"
linkTitle: "Investigate a failed integration"
description: "Match an error to one attempt and prepare a useful support request."
weight: 3
group: 0
tags: ["Integrations and synchronisation", "Error Logs", "Find the relevant event"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Error Logs in QM+](https://qmplus.app/module/admin/preferences/logs).

## Find the relevant event {#steps}

![Error Logs with integration type and date filters](screen-logs.png "Use the filters at the top to find the service and time of your attempt.")

1. Note the time, time zone, service and action that failed. In **Preferences → Error Logs**, select the relevant error type. If the tab is missing, check integration update access.
2. Narrow the search to the service or reference. Compare the time with your attempt. Open the matching details and distinguish a sign-in error from a failure processing an individual record.
3. Check the destination before trying again. For a sync, look up the operation in [Sync & Provisioning](../sync/). A timeout can leave the outcome uncertain.

## Check the result {#check}

If you need help, give support the organisation, time, operation reference and a short description of the expected and actual results. Remove tokens, personal details and message contents from any extract.
