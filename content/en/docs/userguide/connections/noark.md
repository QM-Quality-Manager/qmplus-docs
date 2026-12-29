---
title: "Check a NOARK5 archive export"
linkTitle: "Check a NOARK5 archive export"
description: "Connect an archive configuration to a specific export and its receipt."
weight: 9
group: 2
tags: ["Integrations and synchronisation", "NOARK5", "Follow one document into the archive"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open NOARK5 in QM+](https://qmplus.app/module/admin/preferences/integrations). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

## Follow one document into the archive {#steps}

![NOARK5 archive configuration showing integration type, name and API root](screen-noark.png "Identify the archive configuration by name before entering the receiving service’s address.")

1. In **Integrations → NOARK5**, choose the named configuration. Check the archive type, API root address and format against the receiving archive. Enter the authentication details for that configuration.
2. Check the metadata options by type, code and name. For example, verify that the code for the intended record belongs to the correct archive. Check both the external archive module and the exporting user’s [permissions](../../permissions/).
3. Open the document or case to be archived. Where export is offered, verify the version, destination and metadata before sending. Record the time and reference returned.

## Check the result {#check}

Look up the exported item in the archive and compare its title, version and reference. For a rejected code, correct the mapping. If no receipt arrives, check the archive and [error log](../logs/) before repeating the export.
