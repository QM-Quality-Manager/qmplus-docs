---
title: "Lag et skjema for kvalitetssikring på bilverkstedet"
linkTitle: "Sluttkontroll på bilverkstedet"
description: "Lag et skjema for sluttkontroll av en arbeidsordre. Registrer hva som er kontrollert, be om en beskrivelse av mangler og prøv begge utfall."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Skjemaer", "Kvalitetssikring", "Bilverksted", "Sluttkontroll", "Arbeidsordre", "Utbedring", "Avhengigheter"]
search_terms: ["verksted", "bilreparasjon", "kvalitetskontroll", "sjekkliste for verksted", "KS"]
preview_image: "garage-rework.png"
audience: "admin"
tutorial: true
weight: 9
group: 3
---

Låsen på bakdøren til bil *V-037* er skiftet. Arbeidet stemmer med arbeidsordre *AO-4821*, men mekanikeren finner ikke testprotokollen. Lag et skjema som fanger opp begge deler og bare spør **Hva må utbedres?** når den som kontrollerer, velger **Må utbedres**.

Skjemaet dokumenterer resultatet av verkstedets kontroller. Bruk verkstedets egen prosedyre for å avgjøre hva som skal kontrolleres og hvem som kan godkjenne utleveringen.

## Forbered tre spørsmål med enkeltvalg {#choices}

Åpne [Administrator → Skjema og data → Kategorier](https://qmplus.app/module/admin/forms-hub/categories). Se etter gruppene nedenfor i verkstedets avdeling. Mangler en gruppe, velger du **Ny**, skriver inn navnet, velger **Enkeltvalg** og sjekker avdeling og synlighet. Legg til hvert svar som en kategori i gruppen og lagre. [Se hvordan du legger til kategorier](../categories/).

| Kategorigruppe | Svar |
| --- | --- |
| Arbeid i tråd med ordren | Ja, Nei |
| Kontroller dokumentert | Ja, Nei |
| Resultat av sluttkontroll | Godkjent, Må utbedres |

Bruk hver sin gruppe for de to ja/nei-spørsmålene. Da kan mekanikeren bekrefte at arbeidet er utført og samtidig registrere at dokumentasjon mangler. Den som kontrollerer, velger **Resultat av sluttkontroll** selv. QM+ beregner ikke resultatet ut fra de to svarene.

## Opprett verkstedskjemaet {#setup}

1. Velg **Ny** under [Skjemaer](https://qmplus.app/module/admin/forms-hub/forms). Kall skjemaet *Sluttkontroll på verkstedet* under **Oversikt**. Sjekk knappeteksten som vises ved registrering av ny melding. Bruk flagget til å fylle ut de valgte språkene.
2. Velg en [skjematype](../form-types/) som er koblet til arbeidsflyten for verkstedets kontroller. Vi bruker *Verkstedkvalitet* som eksempel. Velg typen før du plasserer feltene. Hvis du bytter type, kan malfeltene lastes inn på nytt.
3. Velg verkstedets avdeling og sjekk synligheten. Velg **Ikke anonym** i dette eksemplet. Forklar i beskrivelsen når skjemaet skal brukes. Skriv for eksempel *Fyll ut én sluttkontroll per arbeidsordre før utlevering.*
4. Åpne **Oppsett**. Velg ikonet med to kolonner over rutenettet. Skriv *Arbeidsordre og kontroller* og *Resultat og oppfølging* som kolonneoverskrifter.

## Bygg de to kolonnene {#layout}

Behold hendelsestidspunktet og beskrivelsen fra malen. For å legge til flere felt velger du **Legg til felt i skjema → Legg til eksisterende felt eller kategori gruppe**. Velg **Tekstfelt**, **Fil** eller **Kategori gruppe**. Velg begge svarene i hver gruppe og lagre utvalget. Tilbake i oppsettet velger du **⋮ → Redigere** på gruppen og angir **Radioknapper** og **Påkrevd**. Dra feltene på plass.

| Arbeidsordre og kontroller | Resultat og oppfølging |
| --- | --- |
| **Dato og tid for kontroll** · Gi malfeltet **Hendelsestidspunkt** nytt navn. | **Resultat av sluttkontroll** · Legg til den tredje kategorigruppen. |
| **Arbeidsordrenummer** · Bruk tekstfelt for å beholde bokstaver og innledende nuller. | **Kontrollert arbeid** · Gi hovedbeskrivelsen nytt navn og spør hva mekanikeren kontrollerte. |
| **Kjøretøy-ID** · Tekstfelt for verkstedets referanse til bilen. | **Hva må utbedres?** · Tekstfelt. Du legger til vilkåret i neste trinn. |
| **Arbeid i tråd med ordren** · Kategorigruppe. | **Dokumentasjon** · Valgfri fil for testprotokoll eller bilde. |
| **Kontroller dokumentert** · Kategorigruppe. | |

![Verkstedskjema med arbeidsordre og to kontroller til venstre og resultat og utbedring til høyre](garage-design.png "Plasser resultatet før spørsmålet om utbedring. Da ser mekanikeren hvilket valg som utløste spørsmålet.")

Åpne **⋮ → Redigere** på et tekstfelt. Fyll ut **Etikett** og **Bruksanvisning** og velg **Lagre endringer**. I dette eksemplet merker du alle feltene i tabellen unntatt *Dokumentasjon* som **Påkrevd**. Velg **Synlig på mobil** for feltene mekanikeren trenger på telefonen. La **Kun synlig for saksbehandler** være av for spørsmål som skal besvares ved kontrollen.

![Innstillinger for det påkrevde tekstfeltet om utbedring med synlighet på mobil og bruksanvisning](garage-field.png "Be om noe nestemann kan kontrollere. Her er bruksanvisningen «Beskriv hva som mangler, og hvordan det skal kontrolleres.»")

Mangler en gruppe, sjekk at den er aktiv og synlig i avdelingen du står i. Har malen flere spørsmål, bør du sjekke om arbeidsflyten bruker dem før du fjerner noen fra skjemaet.

## Vis spørsmålet bare ved behov for utbedring {#condition}

1. Åpne **Avhengigheter → Felter → Legg til felt**. Under **Velg skjemafelt** velger du *Hva må utbedres?* og deretter **Opprett**. Hvis feltet allerede står i listen, går du rett til blyanten.
2. Velg blyanten ved **Felt** og deretter **Legg til avhengighet**. Under **Kategori** velger du svaret *Må utbedres* i gruppen *Resultat av sluttkontroll*. La *Godkjent* stå umerket.
3. Velg **Og** for dette ene vilkåret og deretter **Opprett**. Sjekk raden og velg **Lagre endringer**.

![Avhengighet for Hva må utbedres med svaret Må utbedres fra gruppen Resultat av sluttkontroll](garage-condition.png "Les raden fra venstre. Svaret er Må utbedres, gruppen er Resultat av sluttkontroll og avhengighetstypen er Og.")

## Prøv samme arbeidsordre to ganger {#test}

Velg øyet øverst og deretter **Under registrering**. I denne forhåndsvisningen kontrollerer knappen **Registrere** svarene uten å opprette en melding eller laste opp en fil.

1. Skriv *AO-4821* og *V-037*. Sjekk dato og tid. Under *Kontrollert arbeid* skriver du *Bakdørlås skiftet. Kontroll dokumentert.* Velg **Ja** på begge spørsmålene og **Godkjent**. Spørsmålet om utbedring skal være skjult. Velg **Registrere** og se etter bekreftelsen på at skjemaet er gyldig.
2. Endre **Kontroller dokumentert** til **Nei**. Endre beskrivelsen til *Bakdørlås skiftet. Testprotokoll mangler.* Velg **Må utbedres**. La det nye feltet stå tomt og velg **Registrere**. Du skal få varselet **Obligatorisk felt**.

   ![Forhåndsvisning der det tomme feltet for utbedring er markert med Obligatorisk felt](garage-required.png "Mekanikeren har funnet ut hva som mangler. Nå gjenstår det å beskrive hva som må gjøres.")

3. Skriv *Dokumenter funksjonskontrollen på AO-4821.* Velg **Registrere** på nytt. Forhåndsvisningen skal bekrefte at skjemaet er gyldig. Resultatet er fortsatt **Må utbedres**. Bekreftelsen betyr at skjemaet er ferdig utfylt.
4. Bytt tilbake til **Godkjent** for å sjekke at spørsmålet forsvinner. Blir det stående, sjekk at avhengigheten viser til selve svaret. Vises det aldri, sjekk synligheten på feltet og valgt kategori.

![Utfylt forhåndsvisning av AO-4821 med resultat, beskrivelse av utbedringen og bekreftelse](garage-rework.png "Skjemaet er ferdig utfylt selv om verkstedet fortsatt må følge opp den manglende testprotokollen.")

## Lagre og planlegg etterkontrollen {#save}

Gå tilbake til redigering og velg **Lagre** øverst. Sjekk lagret versjon og publiseringsstatus i skjemalisten. Åpne skjemaet på nytt og sjekk at vilkåret er bevart.

Skal verksmesteren få en oppgave, kan du [lage en oppgavemal](../tasks/) med *Kontroller utbedringen mot arbeidsordren*. Filtrer oppgaven på *Må utbedres* og velg malen under **Oversikt**. Bruk oppdiktede testmeldinger og testmottakere for å sjekke at bare saken med utbedring får oppgaven. Forhåndsvisningen viser ikke om en oppgave ble opprettet.

For et farlig forhold eller en nestenulykke kan du bruke [skjemaet for HMS-avvik](../health-safety-deviation/) for å registrere hendelsen og eventuelle strakstiltak.
