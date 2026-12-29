---
title: "Check a Microsoft 365 connection"
linkTitle: "Check a Microsoft 365 connection"
description: "Find the service responsible for a meeting link, a calendar entry or a document."
weight: 8
group: 2
tags: ["Integrations and synchronisation", "Microsoft 365", "Follow the expected result"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Microsoft 365 in QM+](https://qmplus.app/module/admin/preferences/integrations). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

## Follow the expected result {#steps}

![SharePoint configuration with site, sync direction and folder selection](screen-ms.png "Use the site address at the top and confirm the destination folder before saving.")

1. In **Integrations**, check the Microsoft service card and its [OAuth connection](../sso/). Verify the Microsoft account and organisation used for the connection. Calendar, Teams and SharePoint can be enabled separately.
2. For Calendar, compare one activity’s time and time zone with the entry in the intended mailbox. For Teams, check the meeting link in the invitation and which account can open it.
3. For SharePoint, open **Connection** and identify the site and document library. Review sync direction, file formats and the list columns mapped under **Metadata**. Save changes and check a [linked document](../../document-lifecycle/sharepointdocs/).

## Check the result {#check}

If a file is visible but edits do not arrive, compare the direction with the side you edited. Check write access, file type and column mapping before changing the entire connection.
