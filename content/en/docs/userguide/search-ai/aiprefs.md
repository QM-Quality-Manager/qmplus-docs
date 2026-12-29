---
title: "Manage AI settings"
linkTitle: "Manage AI settings"
description: "Identify the setting that controls a visible option or background summary."
weight: 4
group: 0
tags: ["Search and AI assistance", "AI Settings", "Check the relevant switch"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open AI Settings in QM+](https://qmplus.app/module/admin/preferences/ai). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

## Check the relevant switch {#steps}

![AI preferences with separate controls for document search, case search and questionnaires](screen-aiprefs.png "Check the switch for the specific task. Available controls depend on the enabled modules.")

1. Open **Admin → Preferences → AI Settings**. Which controls appear depends on the modules QM+ has enabled for your organisation.
2. In the user-facing section, check document search, case search and questionnaire creation individually. For example, enabling document search alone will not make AI search available for cases.
3. In the background section, check document and case summarisation separately. Save your changes and reopen the tab. Form filling and translation have their own feature and permission checks.

## Check the result {#check}

Try a [search](../semantic/) or open a questionnaire as an intended user. If a switch is on but the action is missing, compare user permissions, enabled modules and source access. A background feature may have no button in the editor.
