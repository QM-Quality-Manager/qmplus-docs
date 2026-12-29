---
title: "Review and apply pending changes"
linkTitle: "Review and apply pending changes"
description: "See exactly which accounts or departments a provisioning operation will affect."
weight: 7
group: 1
tags: ["Integrations and synchronisation", "Sync & Provisioning", "Check the selection before applying"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Sync & Provisioning in QM+](https://qmplus.app/module/admin/preferences/provisioning).

## Check the selection before applying {#steps}

1. Open **Sync & Provisioning** with provisioning search access. Filter by state and entity type. Examine the source identifier, proposed changes and existing match for one pending row.
2. The header selects a page. Selection can persist across pages. Selecting all matching pending items follows the filter, up to 10,000. **All pending users** and **All pending departments** ignore the current filters.
3. Review the captured selection, including dependent changes and unresolved mappings. Apply departments before users that depend on them. Applying requires update access and server support.

## Check the result {#check}

Open the operation result. For partial completion compare successful, skipped and failed rows before selecting any remaining changes. If the outcome is uncertain, check the destination account and operation history before retrying.
