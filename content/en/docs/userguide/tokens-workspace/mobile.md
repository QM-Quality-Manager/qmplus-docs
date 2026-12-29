---
title: "Disconnect a mobile session"
linkTitle: "Mobile sessions"
description: "Use the account and activity times to identify the mobile token to remove."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Tokens", "Mobile access", "Revocation"]
preview_image: "mobile.png"
weight: 5
group: 2
---

Sam has replaced a phone. The weekly report should continue running while you disconnect the old mobile session.

## Find the session

1. Open [Tokens](https://qmplus.app/module/admin/security-hub/tokens) and choose **Mobile users logged in**.
2. Search for the user. Compare the department, user type and dates if the same name appears more than once.
3. Select the row itself to open the side panel. Check the username and email against the account you intended to find.

![Mobile users logged in showing an entry for Sam Demo](mobile.png "The mobile list identifies users and dates. The weekly report is in the separate API tokens list.")

## Check the dates and disconnect

Compare the last activity and expiry with the information you have about the session. A name alone cannot tell you which handset was used. If several rows look alike, check the times with the user before choosing one.

![Side panel for Sam Demo with the account, last activity, expiry and Disconnect user](disconnect.png "Disconnect user acts on the mobile token you opened.")

Choose **Disconnect user** and confirm the token deletion. Return to the mobile list and verify the selected entry has disappeared. Other tokens can remain for this user, including the report’s API token. The person can sign in again if their account still has access.

To investigate a failed sign-in, use [Security and login history](../../security/).
