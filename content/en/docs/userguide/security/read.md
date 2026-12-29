---
title: "Read the login table and map"
linkTitle: "Table and map"
description: "Compare the identity, status, time and recorded access on each row. Use the map to put the current results in context."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Security", "Login history", "Login department", "Map"]
preview_image: "logins.png"
weight: 2
group: 0
---

The example shows two rows for Sam Demo and one map marker. Start with the table. Each row represents a separate attempt, even if the name and IP address look identical.

![Logins with two example attempts and one map marker for Oslo](logins.png "Only the successful row has usable coordinates in this example. The other attempt still appears in the table.")

## Read across a row

| Column | What to check |
| --- | --- |
| **User**, **Username**, **Email address** | Match the account with the report. **Provider account** can identify the account used at the sign-in provider even when no QM+ user was found. |
| **Login department**, **Login user type** | These describe the context recorded at sign-in. A later change to a person’s assignments does not rewrite it. **Not recorded** means that value is missing. |
| **Status**, **Created on** | Compare the result and time of each attempt. Scroll to the right if necessary. Select **Created on** to change the order. |
| **IP**, **Location** | Compare the network address and available region or city across attempts. Both may be shared by multiple people. |

## Compare Sam’s attempts

| Time | Result | Recorded context |
| --- | --- | --- |
| 08:12 | OAuth login failed | The provider supplied an account. No login department or user type was recorded. |
| 08:18 | Successful | Sam signed in at *North school* as *Report reader*. |

Open [Details](../details/) on the 08:12 row to see why the earlier attempt failed.

## Use the map

The map uses the **current page** of results. An attempt needs usable coordinates to appear. Several markers may overlap. Change page or **Items per page** to see how the markers follow the visible rows.

Use **+** and **−** to zoom. Drag the divider under the map upward to make more room for the table or downward to enlarge the map.

An IP-based location is approximate. A mobile network or VPN can place the marker away from the person. A marker alone cannot establish where someone was. [MaxMind explains the limits of IP geolocation](https://support.maxmind.com/knowledge-base/articles/maxmind-geolocation-accuracy).
