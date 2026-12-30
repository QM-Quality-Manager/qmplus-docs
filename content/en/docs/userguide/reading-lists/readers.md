---
title: "Choose who must read"
linkTitle: "Choose readers"
description: "Combine a department and a user type, exclude a person and decide how to handle future employees."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Reading lists", "Recipients", "Departments", "Groups", "User types"]
search_terms: ["Audience rules", "Dynamic enrollment", "Frozen cohort", "Exclude readers"]
preview_image: "audience.png"
audience: "admin"
weight: 5
group: 1
---

Start with the names you expect to see. At North School, Alex and Sam are employees. Kim maintains the list but is outside the employee audience. Use the preview to check all three.

## Choose a simple audience {#simple}

Open the draft and select **Who must read → Choose readers**. Add a department, choose a [user group](../../user-groups/) or add named people. Use separate selections when any one match should include a person. Check the summary for earlier selections.

![Choose readers with department, people and group options and a combined rule](readers.png "Expand Advanced matching rules to see what the combined condition means.")

## Limit one rule to employees at North School {#combine}

1. Expand **Advanced matching rules**. Choose **Add recipient rule** if you need a new rule.
2. In that rule, leave **Everyone within list visibility** clear. Choose **User types** and select *Employee*.
3. In the **same rule**, enable **Limit this rule by department**. Select *North School* and choose the department alone for visibility. Leave individuals and groups empty.
4. Remove any separate rule that already includes the whole school if that was only a trial selection. Check **Excluded people**. Choose **Done** and save the draft.

![Advanced matching rules with one user type and a department condition in the same rule](audience.png "One combined rule targets employees at this school. Two separate rules can include other people.")

A person must meet all the conditions in one rule. Department and user type must occur together on the same active [membership](../../users/access/#assign). An employee at a different school who is only a visitor here will not qualify through this rule. Matching any rule is enough. An explicit exclusion takes precedence.

## Decide who joins later {#enrollment}

Under **Enrollment**, choose **Dynamic** for ongoing onboarding. Future employees can qualify when their membership changes. Choose **Frozen campaign cohort** for a fixed group at publication. Check [late entrants](../deadlines/#late) for a fixed deadline.

## Check access separately {#access}

A rule selects readers. It does not grant document access. List, section and item restrictions apply together with [folder access](../../user-groups/folders/). In **Preview → Preview as a reader**, compare an intended employee with a person outside the audience. [Check both results](../publish/#simulate) before publishing.
