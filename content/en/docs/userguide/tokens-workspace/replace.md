---
title: "Replace or revoke an API token"
linkTitle: "Replacement and deletion"
description: "Keep a planned replacement separate from an urgent revocation. Check which clients use the old token before removing it."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Tokens", "API tokens", "Expiry", "Revocation"]
preview_image: "selected.png"
weight: 4
group: 2
---

The saved token page lets you inspect the assignment and expiry. To change either, create another token. Changing your organization’s lifetime limit affects new tokens. Existing tokens keep their expiry dates.

## Replace a token before it expires

1. Open the *Weekly report* row and check the account, department, user type and expiry. Identify every client using this token.
2. [Create a replacement](../create/) with a distinct name, for example *Weekly report 2027*.
3. Update each client’s stored credentials. Run a report preview using the new token and verify that it returns the expected department’s data.
4. Return to **API tokens**. Find the **old** row by title and expiry date. Choose the trash icon on that row and confirm in the **Confirm token deletion** dialog.
5. Check that the old entry is gone and the new one remains. Verify the next scheduled run.

If the old token has already expired, start with the replacement. The client needs the new credentials to resume.

## If the token was exposed {#exposed}

Revoke the exposed token promptly using its row’s trash icon. Clients still using it will need replacement credentials. Follow your organization’s incident procedure and check where the value was shared. [OWASP describes rotation and revocation](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html).

## Check the selection before deleting {#selection}

> **Delete tokens** in the selection toolbar can remove all selected tokens immediately, even when only one box is checked. Review the count and rows before using it.

![A checked row with the selected count and Delete tokens action above the table](selected.png "Use the × beside the count to clear the selection and restore Search and Create.")

For one entry, the row’s trash icon gives you a confirmation step. To disconnect a phone, use the [mobile list](../mobile/) instead.
