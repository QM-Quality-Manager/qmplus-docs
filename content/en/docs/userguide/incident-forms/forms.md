---
title: "Build, preview and save an incident form"
linkTitle: "Build, preview and save an incident form"
description: "Make a short form for reporting a hazard at North School. Check what both the teacher and the handler will see."
weight: 3
group: 0
tags: ["Build an incident form", "Forms", "Start with the intended audience"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
preview_image: "overview.png"
audience: "admin"
---

[Open Forms in QM+](https://qmplus.app/module/admin/forms-hub/forms).

For a complete example, follow the [vehicle workshop quality check](../workshop-quality/) or the [health and safety deviation form](../health-safety-deviation/).

## Start with the intended audience {#steps}

![Forms and Data with Forms selected and three example forms](forms.png "Start with Create above the list. Registration order controls the order in the form picker.")

1. Go to **Admin → Forms & Data → Forms**. Select **Create**. In **Overview**, name the form *Report a hazard*, select the [form type](../form-types/) and choose *North School*. Selecting the type makes **Layout** available.
2. Check department visibility, web and mobile availability, permissions and anonymity. Use the description to explain when to choose this form. Add the safety procedure as a linked document if the teacher needs it.
3. In **Layout**, keep the event date and description, add the *Location* category group and an attachment field. Move the description next to the location and give it enough space. Set the required answers in each component. [Choose fields and conditions](../fields/).
4. Check **Processing** for deadlines and **Notifications** for events. Open preview and compare **During registration** with **During case handling**. Leave a required answer blank, correct the warning and validate again. Preview does not register a message.
5. Review pending changes and select **Save** in the header. Check the saved version and publication status in the listing. Under **Registration order**, move a published internal form with the arrows and choose **Save order**. Ordering applies wherever that form is visible.

![Report a hazard in the form editor with its title, type and description](forms-tabs.png "Once you select a form type, Layout appears beside Overview.")

[Choose who can submit the form and who can open the resulting case](../../permissions/restrict-deviations/). A teacher can report a hazard even when a smaller team handles the follow-up.

## If saving stops or you need an earlier version {#recover}

If images or verification are pending, **Retry** continues that step without making another version. Shared categories and escalation bindings can already be saved separately.

Under **History**, use the eye to inspect an earlier version. The restore action replaces the current layout and fields after confirmation. Compare both previews before restoring.
