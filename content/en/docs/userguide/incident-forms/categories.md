---
title: "Build a category tree"
linkTitle: "Build a category tree"
description: "Let a teacher select Building → Stairs and use that choice to trigger a repair task."
weight: 2
group: 0
tags: ["Build an incident form", "Categories", "Organise the choices"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Categories in QM+](https://qmplus.app/module/admin/forms-hub/categories).

## Organise the choices {#steps}

![New category group showing group type and visibility](screen-new-category.png "Choose how the categories will appear and which departments can use the group.")

1. In **Categories**, search for *Location*. Check the department and visibility before making a second group with the same name.
2. Choose **Create**, name the group, select its group type and set the department. Include subordinate departments if schools below this level should reuse the choices.
3. Under **Categories**, create *Building* as a subgroup. Select it before adding *Stairs* and *Entrance* as categories. Check their indentation. A subgroup organises choices, while the category is the answer the teacher selects.
4. Save and add *Location* to the form layout. In preview, choose *Stairs*, then change it to *Entrance*. Check which extra fields appear each time.

## Check the result {#check}

Before moving or deactivating a shared choice, check **References**, [conditions](../fields/) and [task filters](../tasks/). If a choice disappears, compare the active filter with **All** and check the parent group.
