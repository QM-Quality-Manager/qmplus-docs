---
title: "Set assignment rules and filter case access"
linkTitle: "Fine-grained permissions"
description: "Control which types an administrator can assign and narrow case visibility by form, category, workflow or status."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["User types","Forms","Administration"]
preview_image: "filters.png"
weight: 3
group: 1
---

Open **Fine-grained permissions** on the user type. The first section controls what someone using this type can assign to others. The remaining filters concern what the person can see or do.

![Fine-grained permissions showing assignment access and the available forms filter](filters.png "An empty selection has different effects in the assignment rule and the forms filter.")

## Which types can this administrator assign? {#assignable}

Only system administrators can change **Assignable user types**. **Unrestricted** leaves the choice open to administrators who already have user administration access. **Selected types only** limits the choices to the list you enter. An empty list in this mode prevents all assignments. Existing assignments outside that list appear read-only.

## Narrow a reader’s case list {#cases}

1. Under **Available forms**, select the report form. Leaving this field empty adds no form filter. Selecting a form cannot grant access to it.
2. Under **Category groups by form**, choose **Add form setting** and select the form and relevant groups or categories. A match with one selection is enough. Parent groups and subgroups need separate selections.
3. Use **Allowed workflows** and **Allowed case status groups** to narrow the results further. Leave either field blank to skip that filter.
4. Choose **Save**. Check a case you expect the reader to see and another outside the selected form or status, using the same department and active type.

## Editing and registration {#editing}

**Read only** limits changes to existing case data. Ownership and specific editing permissions can affect what remains editable. **Full registration access** allows registration outside this type’s form filter. Other form and department permissions still apply.
