---
title: "Connect an MCP client"
linkTitle: "Connect an MCP client"
description: "Choose browser sign-in or an existing API token for a client that supports the Model Context Protocol."
weight: 2
group: 0
search_terms: ["MCP", "MCP server", "Connect MCP"]
tags: ["Integrations and synchronisation", "MCP server", "Set up the client for this organisation"]
date: "2026-12-29"
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Open MCP server in QM+](https://qmplus.app/module/admin/preferences/integrations). The QM+ team must enable the relevant module for your organisation. [Check module access and permissions](../../permissions/assign/#modules).

Does your client ask you to sign in through a browser? Follow the steps below. If it asks for an API token you already have, go directly to [the client credentials](../../tokens-workspace/connect/).

## Set up the client for this organisation {#steps}

![MCP server settings with the endpoint switch, address name and connection details](mcp.png "Copy the resource URL from your own connection details. The address shown here is fictional.")

1. Open **MCP server**. For browser sign-in, check the tenant endpoint and address name. An administrator can enable the endpoint and save a unique name of 1–63 lowercase letters, digits or hyphens, beginning and ending with a letter or digit. Changing it breaks existing client addresses.
2. Copy the **MCP resource URL** or the instructions for your client. Metadata and issuer addresses are for discovery. If the OAuth server is unavailable, contact QM+ even if the settings saved successfully.
3. Follow the sign-in prompt and check the organisation, account and requested scopes. For a client using an existing API token, use the separate [token instructions](../../tokens-workspace/connect/). Keep the token out of prompts and screenshots.

## Check the result {#check}

Ask the client to list an item you can read in QM+. If sign-in succeeds but the item is missing, compare the account’s MCP permission, the authorised scopes and its access to the item. Removing a local client registration leaves its API token valid.
