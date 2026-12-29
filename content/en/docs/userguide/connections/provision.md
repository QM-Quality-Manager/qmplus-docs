---
title: "Receive users through SCIM or the provisioning API"
linkTitle: "Receive users through SCIM or the provisioning API"
description: "Choose the connection used by the sending system and check what it can update."
weight: 6
group: 1
tags: ["Integrations and synchronisation", "SCIM / Provisioning", "Map the incoming fields"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open SCIM / Provisioning in QM+](https://qmplus.app/module/admin/preferences/integrations). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

## Map the incoming fields {#steps}

![SCIM configuration with user type mapping and fallback controls](screen-provision.png "Compare the incoming user type with the QM+ type beside it. Check the fallback for unmatched values.")

1. Open the integration that matches the sender. Use **SCIM** for an identity provider sending SCIM records. Choose **Provisioning** when the sender uses the QM+ provisioning API.
2. For SCIM, identify the incoming fields for user type and department. Check what happens when the source omits a value. Compare the fallback with the access intended for a new employee.
3. For provisioning, check user and department synchronisation separately. Configure the sender with the address and bearer token for this connection. Share the token through your organisation’s credential store.

## Check the result {#check}

Trace the first department and one employee by external identifier in [Sync & Provisioning](../sync/). If the department resolves but the user does not, check the user switch, the identifier and the user type mapping.
