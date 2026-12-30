---
title: "Inbound email"
linkTitle: "Inbound email"
description: "How tenant inbox addresses, verified email replies, review, AI triage, and inbound attachments work in QMPlus."
lead: "Set up an inbox for new messages and choose which notifications people can reply to by email."
weight: 22
draft: false
toc: true
date: 2026-08-04
lastmod: 2026-12-30
tags: ["Inbound email", "Inbox", "Attachments", "AI"]
search_terms: ["Inbound email", "Inbound mail", "Verified replies", "Mail triage"]
---

## Before you begin

Ask the QMPlus team to [enable Inbound email for your organisation](../permissions/assign/#modules) and confirm that incoming SMTP mail is configured. A system administrator can then open **Admin → Preferences → Email → Inbound email**.

Choose whether to receive new messages, accept replies to notifications, or both. Processing stays off until you select the options for your organisation.

## Email address types

### Tenant inbox

Use `<tenant-id-or-name>@inbound.qmplus.app` for new messages that need review. Replace the part before `@` with the exact ID or tenant name used by QMPlus. Ask your system administrator to confirm the address before sharing it.

### Verified reply

Choose **Reply** on a comment notification. QMPlus sets the `Reply-To` header to a unique address in this format.

`r+<token>@inbound.qmplus.app`

The temporary token identifies the recipient and notification. Leave the address unchanged and avoid sharing or reusing it.

QMPlus uses the SMTP envelope recipient to route each delivery. Changing the visible **To**, **Cc** or subject fields cannot redirect it to another tenant or case.

## Enable the tenant inbox

Turn on **Accept mail into the tenant review inbox** to allow new messages sent to the tenant inbox address.

Here is what happens when mail arrives.

1. The SMTP service validates the recipient and resolves exactly one active tenant.
2. QMPlus durably records the accepted delivery before background processing begins.
3. The message is parsed into a safe preview, with its processing and audit history available in the `Inbound email` workbench.
4. Enabled triage or review rules determine the next proposed outcome.

When the setting is disabled, new messages to the tenant inbox address are rejected. Deliveries accepted earlier remain available according to their access and retention rules.

## Configure AI triage and outcomes

AI triage is optional and remains off until an administrator accepts the current provider disclosure. Consent is tied to both the policy version and configured provider. A change to either one invalidates the existing consent.

Before enabling AI triage, select an eligible **Triage actor**. QMPlus uses that active user's identity and current access when it evaluates tenant context. You can then allow one or more review outcomes.

- Attach the email to an existing case the triage actor can access.
- Create a new entry through the normal form-entry flow.
- Mark the delivery as spam.
- Send uncertain or policy-limited mail to human review.

AI produces a proposal for review. It cannot bypass the selected outcomes or current QMPlus authorization. Raw MIME and attachment contents are excluded from AI triage. The settings panel lists the provider's current data scope before consent is accepted.

## Enable verified comment replies

Verified replies can be enabled independently for comments on messages, actions, documents, audits, and hearings.

QMPlus checks each reply before adding a comment.

1. QMPlus sends an eligible comment notification with a unique verified reply address in `Reply-To`.
2. The intended recipient replies from the email address associated with their active QMPlus user.
3. On receipt, QMPlus validates the reply route, sender identity, tenant access, supported entity type, target state, and the user's current permission to comment.
4. If every check passes, QMPlus creates one comment and records its inbound-email provenance. Retries do not create duplicate comments.

Forwarding a notification does not transfer the right to comment. An expired, revoked, already consumed, mismatched, or unauthorized reply route cannot perform the business action. A reply that cannot be applied safely is rejected or retained for review according to its processing state.

## Attachments

Attachment contents are never sent to AI triage. Turn on **Allow inbound attachment processing** only when clean, retained attachments may be copied into an approved business operation.

Inbound attachments remain untrusted. Review the sender and expected file before downloading or opening one. Raw email and retained attachment access are restricted separately from ordinary inbox access and may expire according to server retention policy.

## Access and administration

Inbound email permissions are separate so tenants can limit sensitive operations.

| Permission | Allows |
| --- | --- |
| Inbound email menu access | View the tenant inbox, delivery detail, safe preview, and operation timeline. |
| Mail triage review access | Review and decide AI triage proposals. |
| Raw inbound email access | Deliberately download retained raw message source or retained attachments. Raw access is audited. |
| Inbound email administration | Retry, quarantine, release, or otherwise administer eligible deliveries. |

System administrators manage the tenant processing settings. System operations manages the server-wide SMTP domain, availability, storage, security, and retention configuration.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| New mail is rejected | Confirm the exact tenant inbox address, tenant feature, tenant status, and **Accept mail into the tenant review inbox** setting. |
| A reply does not create a comment | Reply to the notification without changing `Reply-To`; use the intended recipient's QMPlus email address; confirm that the entity's comment type and current user permission are still enabled. |
| AI triage cannot be enabled | Confirm that the tenant inbox is enabled, an eligible triage actor and at least one outcome are selected, the AI feature is available, and current provider consent has been accepted. |
| A message is quarantined or needs review | Open its processing history. A disabled outcome, failed authorization check, unsafe content, or temporary processing failure can prevent automatic action. |
| An attachment is unavailable | Confirm attachment processing and raw-access permissions, scanning/retention status, and whether the retained file has expired. |

If the displayed address or server availability is unclear, contact QMPlus system operations before publishing the address externally.

## Trace a delivery

[Check email preferences](../general-preferences/email/), [find the delivery in the inbox](../email-inbox/inbound/) and [review the triage proposal](../email-inbox/triage/). For a shared IMAP account, [check the mailbox settings](../email-inbox/mail/).
