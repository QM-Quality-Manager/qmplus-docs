---
title: "Be om en begrunnelse ved avvisning"
linkTitle: "Dialoger og felt"
description: "Vis et obligatorisk tekstfelt når saksbehandleren velger Avvis, og la Start behandling gå direkte videre."
date: 2026-12-28
lastmod: "2026-12-30"
last_reviewed: "2026-12-28"
search_terms: ["Avvisning", "Avvis en sak"]
tags: ["Arbeidsflytdesigneren", "Dialoger", "Påkrevde felt", "Avvisning"]
preview_image: dialog.png
weight: 7
group: 1
---

## Lag dialogen

Du trenger statusene *Ny* og *Avvist*. [Legg til Avvist](../statuses/) hvis den mangler.

1. Gå til **Struktur → Dialoger → Opprett dialog**.
2. Skriv *Begrunnelse for avvisning* i **Dialognavn**.
3. Velg **Legg til felt**. Skriv *Hvorfor avvises saken?* i **Feltnavn**.
4. Velg **Stort tekstfelt** i **Felttype** og slå på **Påkrevd**.
5. Se på forhåndsvisningen og velg **Lagre endringer** i redigeringspanelet.

![Dialog med ett stort tekstfelt og Påkrevd slått på](dialog.png "Spørsmålet står i feltnavnet. Påkrevd gjelder bare dette feltet.")

## Koble dialogen til én overgang

1. Åpne **Struktur → Overganger**. Velg **Ny overgang**, eller bruk blyanten hvis *Avvis* allerede finnes.
2. Skriv *Avvis*. Velg *Ny* som fra-status og *Avvist* som til-status.
3. Velg *Begrunnelse for avvisning* under **Dialog**. Lagre overgangen og eventuelle endringer i arbeidsflyten.
4. Se etter dialognavnet i kolonnen **Dialog** på raden *Avvis*. Raden *Start behandling* skal fortsatt vise en strek.

![Avvis med Begrunnelse for avvisning valgt under Dialog](attach.png "En dialog som bare ligger i dialoglisten vises ikke automatisk ved en overgang.")

## Kontroller det saksbehandleren ser

![Forhåndsvisning av begrunnelsen med et obligatorisk spørsmål og knappene Avbryt og Lagre](preview.png "Forhåndsvisningen lar deg lese spørsmålet slik saksbehandleren møter det.")

Prøv *Avvis* på en testmelding med status *Ny*. La begrunnelsen stå tom og forsøk å fullføre. Skriv så *Samme feil er registrert tidligere* og fullfør. Forventet sluttstatus er *Avvist*. Velger du **Avbryt** i stedet, skal saken bli stående i *Ny*.

## Velg felt etter hva som skal skje

- Bruk tekst, nummer eller dato når du trenger en opplysning. Et stort tekstfelt egner seg til en forklaring.
- Velg **Kommentar (varsel)** for en kommentar. Kontroller hvem som kan lese den, om forfatteren kan endre synligheten og om ekstra mottakere kan varsles.
- Ved opprettelse av tiltak gjelder **Tiltaksnavn** og **Oppgaveoppsett** det nye tiltaket. **Utfør oppgave** gjelder gjeldende oppgave.

Hvis flere overganger bruker samme dialog, vil en endring i dialogen gjelde alle som bruker den. Lag en egen dialog hvis bare én overgang skal endres.
