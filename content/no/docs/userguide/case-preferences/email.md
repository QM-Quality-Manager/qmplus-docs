---
title: "Test utgående e-post"
linkTitle: "Test utgående e-post"
description: "Skill mellom felles e-postvalg, egen SMTP-tjener og innstillinger for hendelser."
weight: 4
group: 0
tags: ["Saksinnstillinger og varsling", "E-post", "Kontroller levering med en testadresse"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne E-post i QM+](https://qmplus.app/module/admin/preferences/email).

## Kontroller levering med en testadresse {#steps}

![E-postinnstillinger med utgående e-post og SMTP-felt](email.png "Kontroller valgt fane før du redigerer. Valget for egen SMTP gjelder utgående e-post.")

1. Sjekk først [Generell → Plattform sender e-post](../../general-preferences/email/). Åpne **E-post** og velg utgående e-post hvis du ser flere faner. Se [innkommende e-post](../../email-inbox/inbound/) for mottak.
2. Velg **Bruk tilpasset SMTP** hvis virksomheten bruker egen e-posttjener. Angi tjener, port, STARTTLS og påloggingsopplysninger fra e-postansvarlig. Velg avsendernavn og adresse mottakerne kjenner igjen.
3. Legg inn ekstra SMTP-egenskaper når leverandøren oppgir dem. Bruk en testadresse og et gjenkjennelig emne som *Leveringskontroll kl. 10.15*. **Send testmelding** sender ekte e-post. Kontroller innboks og avsender.

## Kontroller resultatet {#check}

Se over ventende endringer og lagre. Åpne E-post på nytt og kontroller innstillingene. En mottatt test bekrefter denne leveringsveien. Ved uteblitt påminnelse sjekker du også fristen, tidspunkt for påminnelse og [varslingspolicyen](../policy/).
