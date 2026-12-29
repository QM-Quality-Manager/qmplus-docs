---
title: "Check linked SharePoint documents"
linkTitle: "Check linked SharePoint documents"
description: "Find the right library and determine which side supplies the document."
weight: 8
group: 2
tags: ["Documents from draft to revision", "External Sources", "Follow one file"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "user"
---

[Open External Sources in QM+](https://qmplus.app/module/admin/documents-hub/external-sources). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

## Follow one file {#steps}

1. Open **Admin → Documents → External Sources**. If missing, check integration update access and whether an active SharePoint connection exists. Select the library by its site and name.
2. Browse to the source file. Compare the path, file name, linked QM+ document and any errors. An identical file name in another library can refer to a different procedure.
3. For import, check the destination folder in QM+. For export, check the SharePoint folder, selected file formats and mapped library columns in [connection settings](../../connections/ms/).

## Check the result {#check}

Compare a known document in both systems after sync. If the file arrives without metadata, check write access to library columns and mapping errors before repeating the entire transfer.
