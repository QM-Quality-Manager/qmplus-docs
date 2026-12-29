---
title: "Choose the organisation’s default time zone"
linkTitle: "Time zone"
description: "Select a city, check a document date and understand why a recipient may see a different time."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["General preferences","Time zone","Documents","Notifications"]
preview_image: "zone.png"
weight: 5
group: 1
---

## Set a region and city {#choose}

Use **Default timezone** for the location whose local dates the organisation uses. Choose *Europe/Oslo* for a Norwegian school. A city-based time zone follows seasonal clock changes.

![Default timezone showing Europe/Oslo](zone.png "The selector displays Europe/Oslo when no time zone has been supplied. Select a value explicitly if the time zone matters for reporting.")

1. Scroll to **Default timezone** below **User search**.
2. Open the list and type part of a city name. For a UK office, type *London* and select **Europe/London** from the suggestions.
3. Check that the field shows the full region and city. Choose **Save changes**, reopen General and confirm the value.

![London typed into the field with Europe/London offered in the suggestion list](choose-zone.png "Choose the suggestion to set the value. The search text alone is incomplete.")

## Why dates can differ {#dates}

Consider a document updated on 15 January at 23:30 UTC. In London it is still 15 January. In Oslo it is 00:30 on 16 January. The same update can therefore appear under different calendar dates.

| Where you are looking | Which time zone matters |
| --- | --- |
| A newly generated document export | QM+ uses the organisation’s zone to format dates such as creation, last update and next audit. |
| A notification about access granted to a case | QM+ uses a valid time zone on the recipient’s account first, then the organisation’s zone, then UTC. |

## Verify a difference {#verify}

Generate a fresh export of the same document version. Compare the same field in both copies, ideally a timestamp near midnight. Changing the default can change how QM+ prints the date. Previously downloaded files and sent messages keep their original text.

For a discrepancy reported by one recipient, identify the exact notification and check the recipient’s time zone before changing the setting for everyone. If the date of an activity itself is wrong, [check the scheduled occurrence](../../activities/update/#scope).
