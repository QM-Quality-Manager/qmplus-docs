---
title: "Lag et skjema for HMS-avvik"
linkTitle: "HMS-avvik og nestenulykker"
description: "Lag et skjema for farlige forhold, nestenulykker og personskader. Vis et eget spørsmål ved nestenulykker, prøv skjemaet og sjekk hvem som får saken."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Skjemaer", "HMS", "Helse, miljø og sikkerhet", "Avvik", "Nestenulykke", "Farlig forhold", "Avviksmelding", "Avhengigheter"]
search_terms: ["HMS", "HMS-avvik", "arbeidsmiljø", "personskade", "meld fra om fare", "uønsket hendelse"]
preview_image: "hse-near-miss.png"
audience: "admin"
tutorial: true
weight: 10
group: 3
---

En kollega ser en eske som stikker ut over gangen på lageret. Senere faller en eske ned rett etter at en person har gått forbi. Lag ett skjema som kan brukes til begge situasjonene. Ved en nestenulykke får melderen også spørsmålet **Hva kunne ha skjedd?** Da kan leseren skille hendelsen fra de mulige konsekvensene.

## Gi melderen tre valg {#choices}

Se etter en gruppe med passende svar under [Administrator → Skjema og data → Kategorier](https://qmplus.app/module/admin/forms-hub/categories). For å lage eksemplet velger du **Ny**, kaller gruppen *Hva melder du fra om?*, velger **Enkeltvalg** og angir avdeling og synlighet. Legg til de tre svarene som [kategorier](../categories/) og lagre.

| Svar | Eksempel i dette skjemaet |
| --- | --- |
| Farlig forhold | En eske stikker ut over gangen. |
| Nestenulykke | En eske falt ned og holdt på å treffe en kollega. |
| Personskade | En kollega ble skadet da en eske falt ned. |

Dette er eksempler på svaralternativer. Bruk begrepene og melderutinene dere har i virksomheten. Med enkeltvalg registrerer melderen én hovedtype hendelse. Trenger dere også å registrere årsak, kan dere bruke en egen gruppe for det.

## Opprett skjemaet og velg hvem som kan melde {#setup}

1. Åpne [Skjemaer](https://qmplus.app/module/admin/forms-hub/forms) og velg **Ny**. Skriv *Meld HMS-avvik* under **Oversikt**. Sjekk knappeteksten og de valgte språkene. Bruk en kort beskrivelse, for eksempel *Fortell hvor og når det skjedde, hva du observerte og hva som allerede er gjort.*
2. Velg [skjematypen](../form-types/) som bruker arbeidsflyten for avvik. Vi bruker *HMS*. Velg typen før du redigerer feltene. Hvis du bytter skjematype, kan malfeltene lastes inn på nytt. Angi avdeling og sjekk tilgjengeligheten på nett og mobil.
3. Velg **Anonymitet** i tråd med melderutinene deres. Her bruker vi **Ikke anonym**. Be om opplysningene saksbehandleren trenger. Unngå unødvendige personopplysninger i fritekst og vedlegg.
4. Skal ansatte kunne melde mens et mindre team behandler sakene, beholder du de ansattes tilgang under **Skjematilgangsroller**. Følg [eksemplet med en egen rolle for teamet](../../permissions/restrict-deviations/#staff) for å angi **Tillatelser for nye meldinger** og sjekke brukertypen. Et vilkår på et felt styrer bare om spørsmålet vises.

## Plasser spørsmålene {#layout}

Åpne **Oppsett** og velg ikonet med to kolonner. Kall kolonnene *Tid, sted og type* og *Hendelse og tiltak*. Bruk hendelsestidspunktet og hovedbeskrivelsen fra malen. Dra dem på plass. Legg til resten med **Legg til felt i skjema → Legg til eksisterende felt eller kategori gruppe**.

| Felt | Slik setter du det opp |
| --- | --- |
| Når skjedde det? | Gi **Hendelsestidspunkt** nytt navn. Gjør feltet påkrevd. Bruk tidspunktet for hendelsen selv om den meldes senere. |
| Nøyaktig sted | Påkrevd **Tekstfelt**. Be om bygg, rom eller gang og et holdepunkt som et hyllenummer. |
| Hva melder du fra om? | Velg **Kategori gruppe** og ta med alle tre svarene. Lagre utvalget. Velg **⋮ → Redigere** på gruppen i oppsettet og angi **Radioknapper** og **Påkrevd**. |
| Hva skjedde? | Gi hovedbeskrivelsen nytt navn. Gjør feltet påkrevd og be melderen beskrive hendelsesforløpet med egne ord. |
| Hva kunne ha skjedd? | Legg til et påkrevd **Tekstfelt**. Vilkåret nedenfor viser det bare ved en nestenulykke. |
| Strakstiltak | Valgfritt **Tekstfelt** for det som allerede er gjort, for eksempel at skiftleder er varslet. |
| Bilde eller skisse | Valgfri **Fil**. Melderen kan fullføre uten bilde. |

![Skjema for HMS-avvik med tid, sted og hendelsestype til venstre og fire felt til høyre](hse-design.png "Plasser de tre første spørsmålene til venstre. Skill beskrivelsen av hendelsen fra den mulige konsekvensen til høyre.")

Bruk **⋮ → Redigere** på hvert tekstfelt. Fyll ut spørsmålet under **Etikett** og en kort veiledning under **Bruksanvisning**. Velg **Påkrevd** som angitt ovenfor. Sjekk **Synlig på mobil** for dem som melder på telefonen. La **Kun synlig for saksbehandler** være av for disse spørsmålene. Velg **Lagre endringer** i feltpanelet.

![Innstillinger for Hva kunne ha skjedd med veiledning om å beskrive mulige konsekvenser uten å oppgi navn](hse-field.png "Feltet er påkrevd når det vises. Du velger vilkåret under Avhengigheter.")

## Spør om mulige konsekvenser ved en nestenulykke {#condition}

1. Velg **Avhengigheter → Felter → Legg til felt**. Under **Velg skjemafelt** velger du *Hva kunne ha skjedd?* og deretter **Opprett**. Hvis spørsmålet allerede står i listen, redigerer du raden.
2. Velg blyanten ved **Felt** og deretter **Legg til avhengighet**. Under **Kategori** velger du *Nestenulykke* fra *Hva melder du fra om?*. Merk bare dette svaret.
3. Velg **Og** for dette ene vilkåret og deretter **Opprett**. Sjekk svaret og gruppen på raden. Velg **Lagre endringer**.

![Avhengighet som knytter Hva kunne ha skjedd til svaret Nestenulykke i gruppen for hendelsestype](hse-condition.png "Overskriften viser spørsmålet som skal dukke opp. Raden viser svaret som utløser spørsmålet.")

## Sammenlign to meldinger fra samme lagergang {#test}

Velg øyet og **Under registrering**. I denne forhåndsvisningen kontrollerer knappen **Registrere** svarene uten å sende en melding eller laste opp en fil.

### Meld et farlig forhold {#unsafe}

Sjekk dato og tid. Skriv *Lager, gang B, hylle 3* og velg **Farlig forhold**. Skriv *En eske stikker ut over gangen.* Under **Strakstiltak** skriver du *Skiftleder er varslet.* La vedlegget stå tomt og velg **Registrere**. Skjemaet skal bli godkjent uten spørsmål om hva som kunne ha skjedd.

![Gyldig forhåndsvisning av et farlig forhold uten spørsmål om mulig konsekvens eller krav om vedlegg](hse-unsafe.png "Etter beskrivelsen kommer du rett til Strakstiltak. Du trenger ikke bilde i dette eksemplet.")

### Endre meldingen til en nestenulykke {#near-miss}

1. Behold stedet og velg **Nestenulykke**. Endre beskrivelsen til *En eske falt ned i gangen rett etter at en kollega gikk forbi.*
2. La **Hva kunne ha skjedd?** stå tomt og velg **Registrere**. Sjekk at varselet vises ved dette spørsmålet.
3. Skriv *Esken kunne ha truffet kollegaen.* Velg **Registrere** på nytt. Forhåndsvisningen skal nå bekrefte at skjemaet er gyldig.
4. Bytt tilbake til **Farlig forhold**. Tilleggsspørsmålet skal forsvinne. Blir det stående, sjekk hvilken kategori avhengigheten bruker. Hvis det aldri dukket opp, sjekk valgt gruppe og synligheten på feltet.

![Gyldig forhåndsvisning av en nestenulykke med egen beskrivelse av hvem esken kunne ha truffet](hse-near-miss.png "Saksbehandleren kan lese om hendelsen, den mulige konsekvensen og det som allerede er gjort, hver for seg.")

## Sjekk at saken kommer til HMS-teamet {#save}

1. Sammenlign **Under saksbehandling** med **Under registrering**. Sjekk at saksbehandleren kan skille mellom sted, hendelse, mulig konsekvens og strakstiltak.
2. Sjekk fristene under **Prosessering** og hendelsene under **Varsler** i redigeringsvinduet. Velg **Lagre** øverst. Sjekk lagret versjon og publiseringsstatus i skjemalisten.
3. [Simuler saksbehandlerregelen](../../rules-workspace/simulate/) med skjemaet, avdelingen meldingen registreres på og den samme kategorien der det er aktuelt. Hvis du ikke får treff, sjekk avdelingen og vilkårene i regelen. Simuleringen viser hvem som får treff. Tilgang til den lagrede saken må sjekkes separat.
4. Bruk oppdiktede data og testmottakere i et testmiljø for å kontrollere varsling og tilgang. [Send inn en testmelding](../../case-handling/register/), noter meldingsnummeret og be den tiltenkte saksbehandleren åpne saken. Er tilgangen begrenset, kan du [sammenligne to saksbehandlere](../../permissions/restrict-deviations/#verify). Forhåndsvisningen tester ikke fordeling, varsling eller tilgang til en lagret sak.

For en arbeidsordre med manglende dokumentasjon kan du bruke [sluttkontrollen på bilverkstedet](../workshop-quality/).
