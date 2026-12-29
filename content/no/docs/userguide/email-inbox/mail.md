---
title: "Koble til en delt postkasse"
linkTitle: "Koble til en delt postkasse"
description: "Sett opp mottak og avsenderadresse for svar fra samme postkasse."
weight: 1
group: 0
tags: ["Innkommende e-post og sortering", "E-post", "Konfigurer delt IMAP"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "admin"
---

[Åpne E-post i QM+](https://qmplus.app/module/admin/preferences/integrations). QM+ må ha aktivert den aktuelle modulen for virksomheten. [Sjekk modul og tillatelser](../../permissions/assign/#modules).

## Konfigurer delt IMAP {#steps}

1. Åpne **Integrasjoner → E-post** og velg eller legg til en postkasse. Velg delt IMAP og gi den et gjenkjennelig navn, for eksempel Brukerstøtte.
2. Fyll inn IMAP-vert, port, autentiseringsmetode, påloggingsopplysninger og TLS-valg fra den som drifter postkassen. Port 993 er forhåndsutfylt. Sjekk verdiene mot serveren før du lagrer.
3. For svar kontrollerer du avsenderadresse, SMTP-vert, port og valget for implisitt TLS. SMTP-porten viser først 587. Bruk [e-postinnstillinger](../../case-preferences/email/) for generelle utgående varsler.

## Kontroller resultatet {#check}

Lagre, åpne postkassen igjen og sjekk en kjent innkommende e-post. Hvis e-post kommer inn, men svar feiler, sjekk SMTP og avsendertilgang. For e-post til virksomhetens QM+-adresse følger du [Innkommende e-post](../inbound/).
