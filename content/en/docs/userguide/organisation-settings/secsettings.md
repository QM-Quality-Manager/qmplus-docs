---
title: "Set sign-in rules and token lifetime"
linkTitle: "Set sign-in rules and token lifetime"
description: "Distinguish local passwords, single sign-on and the lifetime of new API tokens."
weight: 4
group: 0
tags: ["Organisation settings", "Security settings", "Choose the policy to change"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open Security settings in QM+](https://qmplus.app/module/admin/preferences/security).

## Choose the policy to change {#steps}

![Security settings with token lifetime and password controls](prefs.png "Choose Security settings in Preferences to set the policy. Login history has its own screen.")

1. Open **Admin → Preferences → Security settings**. Check password length and the required counts for digits, uppercase and lowercase letters and symbols. The two-factor setting applies to local sign-in.
2. If you show only the single sign-on button, verify the provider first. The username and password fields are hidden initially. Use **Other…** where available to show the alternative.
3. Under **API token lifetime**, choose unlimited or enter a positive whole number of months. The default limit is 24 months. Existing tokens keep their expiry dates.

## Check the result {#check}

Save changes and check a new sign-in in a separate session. Verify failures in [Security](../../security/). For an existing token that expires too late, review [replacement and deletion](../../tokens-workspace/replace/).
