---
title: "Find the token an application or phone uses"
linkTitle: "Find a token"
description: "Choose the correct list and identify the entry by its user, department and expiry date."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Tokens", "API tokens", "Mobile access"]
preview_image: "tokens.png"
weight: 1
group: 0
---

A school runs a weekly report using Sam Demo’s account. Sam also uses QM+ on a phone. To change the report’s access without interrupting the phone, start with the correct list.

## Choose a list

Open **Admin → Security → Overview** and choose **Manage Tokens**. You can also use the **Tokens** tab.

![The Security overview with Manage Tokens and View Security](overview.png "Manage Tokens opens the access lists. View Security opens the history of sign-in attempts.")

| If you want to… | Open | What a row opens |
| --- | --- | --- |
| Check the weekly report, SCIM or an MCP client | **API tokens** | The integration’s assignment, expiry and credentials |
| Review or end access from the mobile app | **Mobile users logged in** | A side panel with account and session details |

## Identify the report

1. Open **API tokens**. Enter *Demo* in **Search**. You can also search by the user’s email, department or user type. A token title alone may give no results.
2. Find *Weekly report* under **Title**. Check **User**, **Department** and **User Type**. More than one token can use the same account.
3. Check **Expire Date**. **Update Date** is a separate timestamp. Use **Columns** or scroll horizontally if a column is out of view.

![Weekly report assigned to Sam Demo in Demokommune with the Report reader user type](tokens.png "The report uses Sam’s Report reader assignment. The date at the right tells you when its token expires.")

Select the row itself to inspect the token. Its credentials may be visible on the next screen. A checkbox selects the row for [deletion](../replace/#selection) and changes the toolbar.
