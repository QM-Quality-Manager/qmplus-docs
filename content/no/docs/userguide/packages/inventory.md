---
title: "Finn et produkt og sjekk beholdningen"
linkTitle: "Finn et produkt og sjekk beholdningen"
description: "Finn ut hvilken lagervisning avdelingen bruker før du leter etter tilgjengelig antall."
weight: 3
group: 1
tags: ["Markedsplass og lager", "Lager", "Følg en vare til en lagerplass"]
date: "2026-12-29"
lastmod: "2026-12-29"
last_reviewed: "2026-12-29"
preview_image: "overview.png"
audience: "user"
---

[Åpne Lager i QM+](https://qmplus.app/module/admin/inventory/inventories). QM+ må ha aktivert den aktuelle modulen for virksomheten. [Sjekk modul og tillatelser](../../permissions/assign/#modules).

## Følg en vare til en lagerplass {#steps}

1. I produktregisteret åpner du [Produsenter](https://qmplus.app/module/admin/inventory/manufacturers). Finn eller legg til produsenten. Under [Produkter](https://qmplus.app/module/admin/inventory/products) velger du produsenten og sjekker modellnummer eller strekkode.
2. Under **Lager** sjekker du lagernavn, avdeling, synlighet og kategorier. En produktbeskrivelse eller håndbok sier ingenting om antall på lager.
3. Bruker virksomheten [Lager V2](https://qmplus.app/module/admin/inventory/v2), finn varen i katalogen og velg lagerplass der. Sjekk beholdning og bevegelser for denne plassen. Tilgang til katalogen og rett til å registrere bevegelser er separate tillatelser.

## Kontroller resultatet {#check}

Har du ti enheter og tar ut to, skal det være åtte igjen på denne lagerplassen. Sjekk avdeling, enhet og registrert bevegelse ved avvik. Kostpris og salgspris har egne tillatelser.
