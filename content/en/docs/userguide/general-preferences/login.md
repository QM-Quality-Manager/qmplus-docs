---
title: "Set the heading people see at sign-in"
linkTitle: "Login title"
description: "See both sign-in steps, add a custom heading and restore the company display name."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["General preferences","Sign-in","Administration"]
preview_image: "title.png"
weight: 3
group: 0
---

## See the two steps {#steps}

At a school, staff should see *Welcome to Demokommune* above the username field while continuing to type *demokommune* to find the organisation.

1. On the first screen, enter the **Company login name** under **Organization** and choose **Next**. A link to a specific organisation can skip this step.
2. Once QM+ finds the organisation, it shows the **Login title** if one is set. Otherwise it uses the **Company display name**.

![Organization prompt containing demokommune above the Next button](organisation.png "At this step QM+ needs the company login name. The welcome text comes later.")

## Add a custom heading {#set}

In [General](https://qmplus.app/module/admin/preferences/general), scroll past **Company details**. Enter *Welcome to Demokommune* under **Login title**. Keep the text short and suitable for anyone visiting the sign-in page. The field stores one heading, so choose wording that works for your users across languages.

![Login title field containing Welcome to Demokommune](title.png "This changes the heading without renaming the organisation.")

Choose **Save changes**.

## Check the result or restore the display name {#verify}

Open a fresh sign-in page in a private window. Enter *demokommune* and choose **Next**. You can check the heading without entering a password.

![Welcome to Demokommune displayed above the username and password fields](sign-in.png "With a custom title, staff see the welcome text.")

To return to the display name, clear **Login title**, choose **Save changes** and repeat the check. QM+ treats a title containing only spaces as empty. A custom title can hide a later display-name change until you clear it.

![Demokommune above the username and password fields after the title is cleared](fallback.png "With the title empty, the display name supplies the heading.")

If the organisation cannot be found at the first step, [check the company login name](../company/#verify). If the heading is correct but the user cannot sign in, [check the login history](../../security/).
