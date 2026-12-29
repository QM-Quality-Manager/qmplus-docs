---
title: "Limit a rule to the right cases"
linkTitle: "Case properties"
description: "Combine department, form, category and priority filters. Predict which messages should match before you save."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Rules", "Filters", "Departments", "Categories", "Priorities"]
preview_image: filters.png
weight: 4
group: 1
---

Imagine that the safety coordinator should help only with high-priority messages from one school. A priority filter on its own would include messages from other schools.

## Add a condition

In a handler or notification rule, go to **Case properties → Add filter**. Choose a property, then select the values you want. Repeat for each property.

![Add filter menu with Departments, Forms, Categories and Priorities](filters.png "Message and Action offer all four filters. The other case types offer Departments.")

| Filter | What to check |
| --- | --- |
| **Departments** | Pick the department the case will be registered against. Include each relevant school in your test. |
| **Forms** | Choose the form used to submit the report. Check the title if you have several similar forms. |
| **Categories** | Open a category group. Select the individual entries that should count and check the number selected. |
| **Priorities** | Choose the accepted levels, for example **High**. |

## Combine values

Different properties must all match. Within a single list, one of the selected values is enough. An omitted property places no limit on the rule.

For instance, select *North School* and *South School* in **Departments**, and **High** in **Priorities**. Keep the case type set to **Message**.

| Test message | Expected result for this rule |
| --- | --- |
| North School, High | Match |
| South School, High | Match |
| North School, Low | No match. The priority differs. |
| Central Office, High | No match. The department differs. |

## Remove or change a filter

Change the selected values to narrow the rule. Use the **×** at the right of a filter row to remove that condition. Removing the department filter in this example would include high-priority messages from Central Office too.

Before saving, read the whole rule as a sentence. “Include the coordinator for a high-priority message at North School or South School.” [Test one match and one exception](../simulate/) after saving.
