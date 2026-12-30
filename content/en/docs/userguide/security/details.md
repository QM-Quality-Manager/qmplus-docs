---
title: "Explain a failed sign-in"
linkTitle: "Failure details"
description: "Compare the provider’s identity with the field QM+ checked, then collect a useful support reference."
date: 2026-12-29
lastmod: "2026-12-30"
last_reviewed: "2026-12-29"
tags: ["Security", "Login history", "OAuth", "Troubleshooting"]
preview_image: "details.png"
weight: 3
group: 1
---

Find the failed attempt by time. A later successful sign-in does not explain what happened during the earlier attempt.

[Already have the reason? Go to the next check](#choose-the-next-check). [Sign-in rules](../../organisation-settings/secsettings/) describe the organisation’s settings.

## Open the status details

Scroll horizontally to **Status**. Read the reason beneath the result. Choose **Details** on the failed row if the link is present. QM+ shows the link when the record includes a reason, provider information or diagnostic steps.

![The Status column showing a successful login and an OAuth failure with a Details link](status.png "Choose Details under No matching QMPlus account. The successful row is a separate attempt.")

## Follow Sam’s example

The 08:12 attempt shows **No matching QMPlus account**. In **Login attempt details**, compare these three fields.

| Field | Example | Meaning |
| --- | --- | --- |
| **Provider identity field** | `email` | Which value the provider supplied |
| **Value used for matching** | `sam@example.org` | The value QM+ looked up |
| **QMPlus matching field** | `username` | Where QM+ looked for that value |

![Login attempt details showing email matched against username, with support reference DEMO-0812](details.png "The lookup used an email address. The later successful row shows the username sam.demo.")

The email **sam@example.org** and the username **sam.demo** differ. Ask the administrator who manages sign-in to check the account and field mapping. This example points to an identity mismatch. Resetting the password would leave those values unchanged.

## Choose the next check

| Reason shown | Next check |
| --- | --- |
| No matching account, or multiple accounts match | Compare the lookup value with the configured QM+ field. Check for an existing account before creating another one. |
| The account is inactive | Check the account’s status with the person responsible for user access. |
| A required identity field is missing | Ask the provider administrator whether the configured field was supplied for this attempt. |
| Another login or approval step is required | Ask the user to start a fresh sign-in and complete the provider’s prompts. |
| The provider is unavailable or the problem affects several people | Compare the time and provider across attempts. Pass the available references to the sign-in administrator. |

## Send a useful support report

Record the time and time zone, provider, displayed reason and **Support reference** if present. For this example the reference is *DEMO-0812*. **Failure stage**, **Correlation ID** and **Trace ID** can help the administrator locate the same event. Only populated fields appear.

Use the relevant fields in your support channel. Leave out passwords, token values and unrelated rows. Choose **Close** to return to the table.
