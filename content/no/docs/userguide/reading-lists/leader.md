---
title: "Følg opp den ene lesebekreftelsen som mangler"
linkTitle: "Følg opp forfalt lesing"
description: "Bruk skolens rapport til å forklare 75 % fullføring, undersøk Sams leseoppgave og forhåndsvis en målrettet påminnelse."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Leselister", "Leder", "Forfalt", "Lesestatus"]
search_terms: ["Leserapport for leder", "Manglende lesebekreftelse", "75 % lesing"]
preview_image: "people.png"
audience: "admin"
weight: 16
group: 4
tutorial: true
---

Det er 14. januar. To ansatte fikk [vårens liste](../build-list/) 5. januar med frist 12. januar. Alex er ferdig med begge prosedyrene. Sam sier at den andre ble åpnet. Finn ut hvem som trenger en påminnelse og hva som mangler.

## 1. Avgrens rapporten til skolens liste {#scope}

1. Åpne **Administrator → [Leselister](https://qmplus.app/module/admin/reading-lists)**. Finn *Obligatorisk lesing – våren 2027* og velg **Lesestatus** på raden.
2. Åpne **Rapportfiltre**. Velg *Nord skole*, utelat underavdelinger og sjekk tittelen på listen. Fjern eventuelle filtre for person, status og historisk tidspunkt. Velg **Vis resultater**.
3. Velg **Personer**. Sjekk siste kontroll av lesekrav og rapporttidspunktet. Les **Bekreftet** og **Gjenstår** i sammenheng.

![Personoversikten viser to av to for Alex og én av to for Sam](people.png "Tre av fire lesekrav er bekreftet. Bare Alex er ferdig med hele listen.")

## 2. Forklar hvorfor resultatet er 75 % {#numbers}

| Leser | Evakueringsrutine | Melding av ulykker og nestenulykker | Bekreftet |
| --- | --- | --- | --- |
| Alex | Bekreftet | Bekreftet | 2 av 2 |
| Sam | Bekreftet | Åpnet, venter på bekreftelse | 1 av 2 |

Tre bekreftelser delt på fire lesekrav gir **75 %**. Én av to personer er ferdig med hele listen, altså **50 %**. Den valgfrie personalhåndboken gir ingen lesekrav. Samme rad forklarer både *Gjenstår 1* og *Forfalt 1*.

## 3. Undersøk hva som har skjedd {#details}

Velg **Sam Example**. Finn raden for *Melding av ulykker og nestenulykker*. Sjekk frist, status og at feltet for bekreftelsesdato er tomt.

![Sams lesekrav med én bekreftet prosedyre og én forfalt prosedyre som venter på bekreftelse](sam.png "Prosedyren ble åpnet. QM+ venter fortsatt på at Sam skal bekrefte lesingen.")

Velg **Detaljer** for å undersøke den tildelte revisjonen. Sammenlign med evakueringsrutinen som har både bekreftelsesdato og bekreftet revisjon. Viser oppgaven **Tilgang blokkert**, undersøker du [dokumenttilgangen](../troubleshooting/#missing) først.

## 4. Forhåndsvis påminnelsen {#test}

Behold Sam og vårens liste i filtrene. Velg **Oppfølging**. Utvid raden til Sam. Du skal se én aktuell mottaker. Hvis Alex også står der, lukker du forhåndsvisningen og sjekker filtrene og tildelingsdatoene.

![Forhåndsvisning av oppfølging bare til Sam med melding og knapp for utsending](reminders.png "Velg Lukk når du øver. Legg oppfølgingsmelding i kø bestiller utsending.")

For en reell påminnelse velger du **Legg oppfølgingsmelding i kø** én gang. Sjekk [Sending av påminnelser](../follow-up/#preview) før du prøver igjen. Sam kan gå tilbake til [dashbordet](../employee/#confirm) for å fullføre.

Gå tilbake til **Personer**, fjern personfilteret og oppdater etter at Sam har bekreftet. Med de samme fire lesekravene forventer du **4/4 bekreftet** og **0 gjenstående**. En bekreftelse etter 12. januar kan fortsatt være merket som sen. Ved behov kan du [eksportere rapporten for hele avdelingen](../follow-up/#export).
