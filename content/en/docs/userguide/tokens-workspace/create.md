---
title: "Create an API token for a weekly report"
linkTitle: "Create an API token"
description: "Choose the account the report acts as, set an expiry date and check the department and user type before saving."
date: 2026-12-29
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
tags: ["Tokens", "API tokens", "User types", "Expiry"]
preview_image: "assign.png"
weight: 2
group: 1
---

The report should read data for one department. In this example, Sam Demo has an assignment called *Report reader* in *Demokommune*. Use an assignment in your organization that gives the report the access it needs.

## Name the token and set an expiry date

![API tokens beside the mobile tab with Create above the list](screen-tokens.png "Choose the API tab before opening the creation form at the top right.")

1. Go to [Tokens](https://qmplus.app/module/admin/security-hub/tokens) and select **API tokens → Create**. If the toolbar shows a count, clear the selection first.
2. Enter *Weekly report* in **Token name**. For several reports, include the department or purpose so you can tell them apart.
3. Check **Expiry date**. Use the suggested date or pick a future date. If your organization limits token lifetime, the text under the field gives the latest permitted date.

![Create API token form with the name Weekly report, expiry date and user assignment](create.png "The example has no maximum lifetime. Your form may show a limit. The connection instructions appear after saving.")

## Choose one assignment

1. Under **User Assignment**, choose **Select users**. Find the account, select it and choose **Select 1 user**.
2. Under **Select department & user type**, choose the row containing both *Demokommune* and *Report reader*. Selecting the user alone leaves this step unfinished.
3. If you change users, select the department and user type again. Removing a user clears the previous assignment.

![Sam Demo selected with the Demokommune and Report reader option checked](assign.png "The selected row determines which of Sam’s assignments this integration uses.")

## Save and check the result

Choose **Save** when you are ready to issue the token. The saved view shows the token name, the assignment and **Token Credentials**. Check these before [connecting the report](../connect/).

If **Save** is unavailable, check the name, date, user and selected assignment. If no suitable row is listed, check the account’s [user types](../../users/access/#assign) for that department. If the token settings failed to load, reopen the page.
