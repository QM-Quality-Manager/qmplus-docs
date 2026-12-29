---
title: "Use the credentials your integration expects"
linkTitle: "Connect a client"
description: "Match the client’s sign-in method to the correct value on the saved token page."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Tokens", "API tokens", "Integrations", "MCP", "SCIM"]
preview_image: "mcp.png"
weight: 3
group: 1
---

Stop screen sharing before opening credentials. Go to [API tokens](https://qmplus.app/module/admin/security-hub/tokens), select the saved token and check its department and expiry date.

## Choose the right value

| What the client asks for | What to use in QM+ |
| --- | --- |
| A bearer token, for example in a SCIM client | In **Token Credentials**, choose **Copy bearer token**. This value already combines the tenant ID and the API token. |
| Two separate HTTP headers | Expand **API token and HTTP headers**. Use **API Token** for `auth-token` and **Tenant Id** for `auth-tenant-id`. Take both from the same page. |
| An MCP server address and a bearer token | Use the resource URL under **Connect an AI client with MCP** and the bearer value from this token. |

Use the client’s secret field for credentials. Keep them out of screenshots, tickets and email. If you shared a value accidentally, [revoke the exposed token](../replace/#exposed). See [OWASP’s guidance on handling secrets](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html).

## Connect an MCP client

The QM+ team must [enable MCP for your organization](../../permissions/assign/#modules). Creating an API token or assigning a role does not activate MCP.

![Active MCP server card under Preferences and Integrations](mcp.png "Open the MCP server card for connection details. Its switch shows the status of the integration.")

1. Check **Connect an AI client with MCP**. If it asks you to save first, you are still on the creation form.
2. If QM+ displays connection instructions, follow the instructions for your client. If a URL field appears, use the complete resource URL from **Admin → Preferences → [Integrations](https://qmplus.app/module/admin/preferences/integrations) → MCP server**. Keep the token out of the address.
3. If the settings failed to load, use **Retry**. If the endpoint is unconfigured or unavailable, check **Open integration settings** if shown, or ask the administrator responsible for the MCP server to confirm its address and availability.

## Verify the connection

For the weekly report, preview data you already know the selected user can read. Check the department and the expected records. If the client connects but returns different data, compare the token’s assignment with the permissions required for the report. An MCP client also uses the account’s current [MCP access (ID 1904)](../../../references/permissions/#role-1904).

If the client cannot sign in, check expiry and the credential format first. If you need a different assignment, [issue a replacement](../replace/).
