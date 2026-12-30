---
title: "Innkommende e-post"
linkTitle: "Innkommende e-post"
description: "Slik fungerer leietakeradresser, verifiserte e-postsvar, gjennomgang, KI-triage og innkommende vedlegg i QMPlus."
lead: "Konfigurer innboksen for nye meldinger og velg hvilke varsler brukerne kan svare på via e-post."
weight: 22
draft: false
toc: true
date: 2026-08-04
lastmod: 2026-12-30
tags: ["Inngående e-post", "Innboks", "Vedlegg", "KI"]
search_terms: ["Inngående e-post", "Innkommende e-post", "E-postsvar", "Posttriage"]
---

## Før du begynner

Be QMPlus om å [aktivere Innkommende e-post for virksomheten](../permissions/assign/#modules) og bekrefte at SMTP er satt opp for mottak. En systemadministrator kan deretter åpne **Administrator → Preferanser → E-post → Innkommende e-post**.

Velg om dere vil motta nye meldinger, ta imot svar på varsler eller gjøre begge deler. Behandlingen er avslått til dere velger hvilke funksjoner dere vil bruke.

## Typer e-postadresser

### Leietakerens innboks

Bruk `<leietaker-ID eller -navn>@inbound.qmplus.app` for nye meldinger som skal gjennomgås i innboksen. Erstatt delen foran `@` med den nøyaktige ID-en eller navnet QMPlus bruker for virksomheten. Be systemadministratoren bekrefte adressen før du deler den.

### Verifisert svar

Velg **Svar** på et kommentarvarsel. QMPlus fyller ut `Reply-To` med en unik adresse som ser slik ut.

`r+<token>@inbound.qmplus.app`

Adressen gjelder for én mottaker og ett varsel. Tokenet har begrenset levetid. La adressen stå uendret og unngå å dele eller gjenbruke den.

QMPlus bruker mottakeren i SMTP-konvolutten for å finne riktig innboks eller kommentar. Det hjelper derfor ikke å endre **Til**, **Kopi** eller emnefeltet for å velge en annen virksomhet eller sak.

## Aktiver leietakerens innboks

Slå på **Godta e-post i leietakerens innboks for gjennomgang** for å tillate nye meldinger sendt til leietakeradressen.

Når innstillingen er aktivert:

1. SMTP-tjenesten validerer mottakeren og finner nøyaktig én aktiv leietaker.
2. QMPlus lagrer den mottatte leveransen varig før bakgrunnsbehandlingen starter.
3. Meldingen analyseres til en trygg forhåndsvisning, og behandlings- og revisjonshistorikken blir tilgjengelig i arbeidsområdet `Innkommende e-post`.
4. Aktiverte regler for triage eller gjennomgang bestemmer neste foreslåtte resultat.

Når innstillingen er deaktivert, avvises nye meldinger til leietakeradressen. Leveranser som allerede er mottatt, forblir tilgjengelige i henhold til tilgangs- og oppbevaringsreglene.

## Konfigurer KI-triage og resultater

KI-triage er valgfritt og forblir avslått til en administrator godtar informasjonen om gjeldende leverandør. Samtykket er knyttet til både policyversjonen og den konfigurerte leverandøren. En endring av en av dem ugyldiggjør det eksisterende samtykket.

Før KI-triage aktiveres, må du velge en kvalifisert **Triageaktør**. QMPlus bruker den aktive brukerens identitet og gjeldende tilgang ved vurdering av leietakerkonteksten. Du kan deretter tillate ett eller flere resultater for gjennomgang:

- Knytt e-posten til en eksisterende sak triageaktøren har tilgang til.
- Opprett en ny registrering gjennom den vanlige skjemaflyten.
- Merk leveransen som søppelpost.
- Send usikker eller policybegrenset e-post til manuell gjennomgang.

KI oppretter et forslag som må vurderes. Den omgår ikke de valgte resultatene eller gjeldende QMPlus-autorisasjon. Rå MIME og vedleggsinnhold er utelatt fra KI-triage. Innstillingspanelet viser leverandørens gjeldende dataomfang før samtykket godtas.

## Aktiver verifiserte kommentarsvar

Verifiserte svar kan aktiveres uavhengig for kommentarer på meldinger, tiltak, dokumenter, revisjoner og høringer.

Flyten er slik:

1. QMPlus sender et kvalifisert kommentarvarsel med en unik verifisert svaradresse i `Reply-To`.
2. Den tiltenkte mottakeren svarer fra e-postadressen som tilhører den aktive QMPlus-brukeren.
3. Ved mottak validerer QMPlus svarruten, avsenderidentiteten, leietakertilgangen, støttet entitetstype, målstatusen og brukerens gjeldende tillatelse til å kommentere.
4. Hvis alle kontroller består, oppretter QMPlus én kommentar og registrerer at den kom fra innkommende e-post. Nye behandlingsforsøk oppretter ikke duplikatkommentarer.

Videresending av et varsel overfører ikke retten til å kommentere. En utløpt, tilbakekalt, allerede brukt, feiltilpasset eller uautorisert svarrute kan ikke utføre handlingen. Et svar som ikke kan brukes trygt, avvises eller beholdes for gjennomgang i henhold til behandlingsstatusen.

## Vedlegg

Vedleggsinnhold sendes aldri til KI-triage. Slå bare på **Tillat behandling av inngående vedlegg** når rene, oppbevarte vedlegg kan kopieres til en godkjent forretningsoperasjon.

Innkommende vedlegg er fortsatt ikke klarerte. Kontroller avsenderen og at filen er forventet før du laster den ned eller åpner den. Tilgang til rå e-post og oppbevarte vedlegg styres separat fra vanlig innbokstilgang og kan utløpe i henhold til serverens oppbevaringspolicy.

## Tilgang og administrasjon

Tillatelsene for innkommende e-post er separate, slik at leietakere kan begrense sensitive operasjoner:

| Tillatelse | Gir tilgang til |
| --- | --- |
| Menytilgang til innkommende e-post | Se leietakerens innboks, leveransedetaljer, trygg forhåndsvisning og operasjonshistorikk. |
| Tilgang til gjennomgang av e-posttriage | Vurdere og avgjøre forslag fra KI-triage. |
| Tilgang til rå innkommende e-post | Bevisst laste ned oppbevart rå meldingskilde eller oppbevarte vedlegg. Tilgang til rådata revideres. |
| Administrasjon av innkommende e-post | Prøve behandling på nytt, sette i karantene, frigi eller på annen måte administrere kvalifiserte leveranser. |

Systemadministratorer administrerer leietakerens behandlingsinnstillinger. Systemdriften administrerer det globale SMTP-domenet, tilgjengelighet, lagring, sikkerhet og oppbevaringskonfigurasjon.

## Feilsøking

| Symptom | Dette bør du kontrollere |
| --- | --- |
| Ny e-post avvises | Kontroller nøyaktig leietakeradresse, leietakerfunksjon, leietakerstatus og innstillingen **Godta e-post i leietakerens innboks for gjennomgang**. |
| Et svar oppretter ingen kommentar | Svar på varselet uten å endre `Reply-To`; bruk e-postadressen til den tiltenkte QMPlus-mottakeren; kontroller at kommentartypen for entiteten og brukerens gjeldende tillatelse fortsatt er aktivert. |
| KI-triage kan ikke aktiveres | Kontroller at leietakerens innboks er aktivert, at en kvalifisert triageaktør og minst ett resultat er valgt, at KI-funksjonen er tilgjengelig, og at gjeldende leverandørsamtykke er godtatt. |
| En melding er i karantene eller krever gjennomgang | Åpne behandlingshistorikken. Et deaktivert resultat, en mislykket autorisasjonskontroll, utrygt innhold eller en midlertidig behandlingsfeil kan hindre automatisk handling. |
| Et vedlegg er utilgjengelig | Kontroller vedleggsbehandling og tilgang til rådata, skannings-/oppbevaringsstatus og om den oppbevarte filen har utløpt. |

Hvis den viste adressen eller servertilgjengeligheten er uklar, må du kontakte QMPlus-systemdriften før adressen publiseres eksternt.

## Følg opp en levering

[Kontroller e-postinnstillingene](../general-preferences/email/), [finn leveringen i innboksen](../email-inbox/inbound/) og [vurder KI-forslaget](../email-inbox/triage/). Hvis du bruker en delt IMAP-konto, kan du [kontrollere postkasseinnstillingene](../email-inbox/mail/).
