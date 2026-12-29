---
title: "Set up single sign-on with OAuth"
linkTitle: "Set up single sign-on with OAuth"
description: "Match the identity returned by your provider to the right QM+ user."
weight: 4
group: 1
tags: ["Integrations and synchronisation", "OAuth / SSO", "Configure and test one account"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open OAuth / SSO in QM+](https://qmplus.app/module/admin/preferences/integrations). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

## Configure and test one account {#steps}

![OAuth setup with an empty provider form and required fields highlighted](screen-sso.png "The highlighted fields need values from your provider. Check the directory and application before entering them.")

1. Open **OAuth**. In the provider’s application registration, check the return address for your QM+ environment. For Microsoft Entra ID, use the application’s client ID and the directory’s tenant ID.
2. In **Provider connection**, enter the authorisation and token endpoints for that directory, client details and the signing key address where requested. Enter the secret value in the secret field. Set scopes and duration under **Access and session**.
3. Under **User matching**, choose the identity source and profile field. If it returns an email address, compare it with **Email** first. Add fallbacks only where the same value identifies the same person. Up to three distinct fields can be ordered.

## Check the result {#check}

Save and try a separate browser session while keeping your administrator session open. Verify the name and department before changing [login options](../../organisation-settings/secsettings/). If the provider accepts the login but QM+ cannot find the user, compare the returned field with the account and restore the previous matching order if needed.
