---
title: "Utviklereksempler for integrasjoner"
linkTitle: "Integrasjonseksempler"
description: "Fungerende eksempler og referansemateriale for provisioning og REST API-integrasjoner i QMPlus."
lead: "Bruk utviklereksemplene når du trenger kjørbar kode eller detaljer på endepunktnivå for provisioning, katalogsynkronisering og andre REST API-integrasjoner."
weight: 90
draft: false
toc: true
date: 2026-06-20
lastmod: 2026-12-30
tags: ["Integrasjoner", "API", "Provisjonering"]
search_terms: ["Utviklereksempler", "API-eksempler", "REST API"]
---

QMPlus vedlikeholder offentlige integrasjonseksempler i [developer-integration-examples-repositoriet](https://github.com/QM-Quality-Manager/developer-integration-examples). Repositoriet er laget for utviklere som trenger konkrete request-flyter, autentiseringsoppsett, payload-eksempler og eksempelimplementasjoner utenfor produktgrensesnittet.

## Eksempler for provisioning-API

Bruk katalogeksemplene når du bygger brukerprovisioning eller identitetssynkronisering mot QMPlus.

- [IAM provisioning API](https://github.com/QM-Quality-Manager/developer-integration-examples/blob/main/examples/directory/iam-provisioning-api.md) dokumenterer provisioning-endepunkter, request/response-payloads og forventet oppførsel i katalog-API-et.
- [Hurtigstart for katalogsynkronisering](https://github.com/QM-Quality-Manager/developer-integration-examples/blob/main/examples/directory/quick-start-sync.md) viser de første stegene for å synkronisere brukere fra en ekstern katalog.
- [Autentisering for katalogintegrasjoner](https://github.com/QM-Quality-Manager/developer-integration-examples/blob/main/examples/directory/authentication.md) beskriver hvordan integrasjonsklienter autentiserer seg.
- [Eksempelimplementasjon for katalog](https://github.com/QM-Quality-Manager/developer-integration-examples/tree/main/examples/directory/sample-nodejs) gir kjørbar Node.js-kode for katalogintegrasjoner.

## Andre REST API-eksempler

For generell bruk av plattformens REST API, start med repositoriets README og eksempelet for henting av skjemainnsendinger.

- [Oversikt over repositoriet](https://github.com/QM-Quality-Manager/developer-integration-examples) viser tilgjengelige eksempler.
- [Hent skjemainnsendinger](https://github.com/QM-Quality-Manager/developer-integration-examples/tree/main/examples/retrieve_form_entries) demonstrerer henting av meldinger og tilleggsdata fra plattform-API-et.
- [Veiledning for henting av skjemainnsendinger](https://github.com/QM-Quality-Manager/developer-integration-examples/blob/main/examples/retrieve_form_entries/readme.md) forklarer request-flyten og nødvendig oppsett for eksempelet.

## Relatert QMPlus-oppsett

[Opprett et API-token](../../userguide/tokens-workspace/create/) med tillatelsene integrasjonen trenger. [Kontroller tilkoblingen](../../userguide/tokens-workspace/connect/) og [sjekk innstillingene for provisjonering](../../userguide/connections/provision/).
