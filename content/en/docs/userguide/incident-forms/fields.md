---
title: "Choose fields, conditions and restricted answers"
linkTitle: "Choose fields, conditions and restricted answers"
description: "Match each question to the information you need and check how it behaves for different readers."
weight: 4
group: 1
tags: ["Build an incident form", "Forms", "Configure a field"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
preview_image: "overview.png"
audience: "admin"
search_terms: ["Hidden fields", "Hidden field", "Hide a field"]
---

[Open Forms in QM+](https://qmplus.app/module/admin/forms-hub/forms).

Try a worked example. [Ask for a correction after a workshop check](../workshop-quality/#condition) or [ask about possible consequences after a near miss](../health-safety-deviation/#condition).

## Configure a field {#steps}

![Layout tab in the form editor with the fields of the example form](screen-layout.png "Open Layout to work with fields. Check which fields already come from the form type before adding more.")

1. Open the form in **Layout**. Select a component and edit its label, help, size and availability. Use the event date field for when the incident happened. A general text field called “Date” cannot supply the same structured value.
2. In **Dependencies**, choose the extra question *Which floor?* and make it visible when *Location* is *Stairs*. Preview both branches. If saving reports a loop, check whether two fields depend on each other.
3. For restricted information, configure the hidden field with a [custom permission](../../permissions/custom/). Assign the same permission to the intended user or user type. Compare the saved entry with and without that permission using fictional text.

## Field reference {#controls}

| Use | Example |
| --- | --- |
| Label, image or document reference | Show instructions, a diagram or a procedure. |
| Text or rich text | Use short text for a room number and a longer description for the incident. |
| Date or date range | Record an event or the period affected. |
| Dropdown or category group | Choose a priority, department, handler or reusable classification. |
| Calculator | Record a numeric amount such as repair cost. |
| File or manual signature | Attach evidence or capture a signature where offered. |
| Reporter, on behalf of, anonymity | Check whose identity the form records before entering names. |
| Hidden field | Limit display with the configured permission. A visibility condition alone only controls the question sequence. |
