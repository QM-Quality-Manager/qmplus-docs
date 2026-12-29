---
title: "Check Corpus availability"
linkTitle: "Check Corpus availability"
description: "Identify whether an unavailable source is caused by the connection, permissions or source status."
weight: 6
group: 1
tags: ["Search and AI assistance", "Corpus", "Read the integration status"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Corpus in QM+](https://qmplus.app/module/admin/preferences/corpus). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

## Read the integration status {#steps}

![Corpus settings showing connection checks and the source list](screen-corpusconfig.png "This example shows an unavailable connection. Check the status indicators before looking for a missing source.")

1. Open **Preferences → Corpus**. If the tab is missing, check the Corpus module and your settings and integration permissions.
2. Refresh **Integration readiness**. Check enabled, reachable, authenticated and missing permissions in turn. Record the request ID and error code if a check fails.
3. In **Sources**, find the publisher and country. Check the source state, last update and discovery and fetch status. Compare available, accepted and fetched packages if a recent document is missing.

## Check the result {#check}

Return to [Corpus explorer](../corpus/) and search for a known title with filters cleared. If only one source fails, include its name and update time when contacting support.
