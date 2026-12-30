---
title: "Developer integration examples"
linkTitle: "Developer integration examples"
description: "Working examples and reference material for QMPlus provisioning and REST API integrations."
lead: "Use the developer integration examples when you need runnable code or endpoint-level detail for provisioning, directory synchronization, and other REST API integrations."
weight: 90
draft: false
toc: true
date: 2026-06-20
lastmod: 2026-12-30
tags: ["Integrations", "API", "Provisioning"]
search_terms: ["Integration examples", "REST API", "Developer examples"]
---

QMPlus maintains public integration examples in the [developer-integration-examples repository](https://github.com/QM-Quality-Manager/developer-integration-examples). The repository is intended for developers who need concrete request flows, authentication setup, payload examples, and sample code outside the product UI.

## Provisioning API examples

Use the directory examples when you are building user provisioning or identity synchronization against QMPlus.

- [IAM provisioning API](https://github.com/QM-Quality-Manager/developer-integration-examples/blob/main/examples/directory/iam-provisioning-api.md) documents the provisioning endpoints, request/response payloads, and behavior expected by the directory API.
- [Directory synchronization quick start](https://github.com/QM-Quality-Manager/developer-integration-examples/blob/main/examples/directory/quick-start-sync.md) shows the first steps for synchronizing users from an external directory.
- [Authentication for directory integrations](https://github.com/QM-Quality-Manager/developer-integration-examples/blob/main/examples/directory/authentication.md) covers how integration clients authenticate.
- [Directory sample implementation](https://github.com/QM-Quality-Manager/developer-integration-examples/tree/main/examples/directory/sample-nodejs) provides runnable Node.js code for directory integration work.

## Other REST API examples

For general platform REST API usage, start with the repository README and the form-entry retrieval example.

- [Repository overview](https://github.com/QM-Quality-Manager/developer-integration-examples) lists the available examples.
- [Retrieve form entries](https://github.com/QM-Quality-Manager/developer-integration-examples/tree/main/examples/retrieve_form_entries) demonstrates retrieving messages and additional data from the platform API.
- [Retrieve form entries guide](https://github.com/QM-Quality-Manager/developer-integration-examples/blob/main/examples/retrieve_form_entries/readme.md) explains the request flow and required setup for that example.

## Related QMPlus setup

[Create an API token](../../userguide/tokens-workspace/create/) with the permissions required by your integration. [Verify the connection](../../userguide/tokens-workspace/connect/) and [check provisioning settings](../../userguide/connections/provision/).
