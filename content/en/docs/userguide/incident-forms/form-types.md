---
title: "Choose a workflow for a form type"
linkTitle: "Choose a workflow for a form type"
description: "Connect the school’s hazard reports to a message workflow before building the form."
weight: 1
group: 0
tags: ["Build an incident form", "Form Types", "Create a type"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Form Types in QM+](https://qmplus.app/module/admin/forms-hub/form-types).

## Create a type {#steps}

![New form type with workflow, colours and description](form.png "Select the workflow below the title. It determines how cases from these forms are handled.")

1. Open **Admin → Forms & Data → Form Types**. Search **All** for *Safety incident*. Check its workflow before reusing a type shared by several forms.
2. Choose **Create** for a separate type. Enter *Safety incident*, add the other language versions with the flag and give it a recognisable colour.
3. Under **Workflow**, choose *Deviation handling*. If it is missing, check that the [workflow](../../workflow-designer/use/) is active and handles messages. The repair action can use a separate workflow.
4. Review the default template fields. Include the event date and description if every new form needs them. Use the risk option for a type intended for risk assessment.

## Check the result {#check}

**Save** and check the Workflow column. Start a [new form](../forms/) and select the type. Check the initial fields there. Inspect existing forms individually before assuming their layout has changed.
