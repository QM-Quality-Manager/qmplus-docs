---
title: "Bring users in from a directory"
linkTitle: "Bring users in from a directory"
description: "Check how a source record becomes a QM+ account and department."
weight: 5
group: 1
tags: ["Integrations and synchronisation", "Directory sync", "Trace one known employee"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Directory sync in QM+](https://qmplus.app/module/admin/preferences/integrations). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

## Trace one known employee {#steps}

![LDAP settings with server configuration, synchronisation time and test tab](screen-directory.png "Choose the settings tab to review the server. Use the test tab to check the connection.")

1. For **LDAP**, check the server, search base, filter and search scope. For example, a search limited to one level may omit an employee in a nested unit.
2. For **Microsoft Graph**, check which Microsoft directory the application connects to and which filters include the employee. Compare the source identifier with the existing QM+ user before changing a mapping.
3. Review attribute mappings, department rules and user type assignments. Follow one example from the directory’s department value to the expected [department](../../departments/) and [user type](../../user-types/).

## Check the result {#check}

After the next sync, search for the employee under Users. If missing, check inclusion first, then identifiers and [operation results](../sync/) where available. If the person exists in the wrong unit, check department matching before creating another account.
