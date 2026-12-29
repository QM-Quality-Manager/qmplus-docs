---
title: "Lagre endringer og håndter advarsler"
linkTitle: "Lagre og kontrollere"
description: "Sjekk lagrede verdier, finn årsaken til en deaktivert knapp og se hva du gjør når bare noen endringer er bekreftet."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Generelle innstillinger","Administrasjon","Innlogging","MCP"]
preview_image: "save.png"
weight: 7
group: 2
---

## Lagre og sjekk resultatet {#verify}

1. Se over feltene du har endret, også ulagrede endringer på andre faner som bruker samme lagringsknapp. Knappen gjelder hele det delte skjemaet selv om du har rullet ned til siste felt.
2. Velg **Lagre endringer** nederst i menyen under Preferanser. Vent på den korte bekreftelsen og på at de lagrede verdiene lastes inn igjen.
3. Åpne Generell på nytt. Sammenlign verdiene med notatene dine og sjekk resultatet der brukerne ser det. Du kan for eksempel [åpne brukervalget på nytt](../search/#example) eller [kontrollere overskriften ved innlogging](../login/#verify).

![Lagre endringer nederst i menyen ved siden av bryteren for utgående e-post](save.png "Lagre endringer gjelder også feltene lenger oppe på siden.")

## Lagre endringer er deaktivert {#disabled}

Vent til siden er ferdig lastet. Hvis du har redigert **[Sikkerhetsinnstillinger](https://qmplus.app/module/admin/preferences/security) → Levetid for API-tokener**, sjekk **Maksimal levetid (måneder)**. Når **Begrens levetiden** er valgt, må du oppgi et positivt heltall. En ugyldig verdi hindrer lagring også når du går tilbake til Generell.

![Begrens levetiden er valgt med tomt felt for antall måneder og en feilmelding](invalid.png "Oppgi minst én måned og bruk hele måneder. Behold gjeldende regler hvis du bare skulle endre Generell.")

Hvis du ikke skulle endre levetiden, noter ønskede endringer under Generell, last inn de lagrede verdiene og legg bare inn disse endringene på nytt. Hvis knappen virker, men lagringen mislykkes, [sjekk tilgangen din](../open/#access).

## Les advarselen før du prøver igjen {#errors}

**Last inn lagrede preferanser (forkaster endringer)** erstatter utkastet med de lagrede verdiene. Noter først endringene du vil beholde. Å laste inn på nytt vil ikke angre endringer som allerede er lagret.

| Advarsel | Hva gjør du? |
| --- | --- |
| Ugyldig navn eller beskrivelse | Sjekk [obligatoriske felt, lengde og innlimt tekst](../company/#fields). |
| Virksomhetsnavnet er allerede i bruk ved innlogging | Velg et annet navn. Det er ikke nok å bytte mellom store og små bokstaver. |
| Eksisterende innloggingsnavn er i konflikt | Be kontaktpersonen din i QM+ om hjelp til å løse konflikten før navnebyttet. |
| Virksomhetsopplysningene er endret | Last inn på nytt og sammenlign med de nyeste opplysningene. Gjenta bare endringene som fortsatt trengs. |
| Andre preferanser ble lagret | Sjekk andre preferanser og virksomhetsopplysninger hver for seg som beskrevet nedenfor. |
| Endringene kunne ikke bekreftes | Lagringen eller oppdateringen av siden kan ha mislyktes. Sjekk lagrede verdier før du prøver igjen. |

![Advarsel om at virksomhetsnavnet allerede er i bruk ved innlogging, med knapp for å laste inn på nytt](duplicate.png "Konflikten gjelder navnet ved innlogging. Å endre visningsnavnet løser ikke problemet.")

## Når bare deler av endringen er lagret {#partial}

Tenk deg at du endret virksomhetsnavnet ved innlogging og standardvalget for brukersøk samtidig. QM+ kan lagre søkeinnstillingen før virksomhetsopplysningene blir bekreftet.

![Advarsel om at andre preferanser ble lagret, men at virksomhetsopplysningene ikke kunne bekreftes](partial.png "Last inn lagrede preferanser før du vurderer hva du må gjøre på nytt.")

1. Noter hvilke verdier du ønsket, og last inn lagrede preferanser.
2. Sjekk både **Virksomhetsnavn ved innlogging** og **Søk i alle avdelinger som standard**. Er søkeinnstillingen riktig, lar du den stå.
3. Rett bare det som mangler. Sjekk navnet i feltet **Organisasjon** før du varsler om navnebyttet. Hvis advarselen kommer tilbake, oppgi tidspunkt, feltnavn og advarselstekst til kontaktpersonen din i QM+.

## Hvis du bruker MCP {#mcp}

Med [MCP tilkoblet](../../tokens-workspace/connect/) kan en systemadministrator be en godkjent klient lese innloggingstittel, standardvalg for brukersøk, tidssone og innstilling for utgående e-post. En verdi som ikke er satt, kan bety at en standardverdi gjelder. Be om en forhåndsvisning før en endring utføres. Klienten bruker gjeldende versjon og en begrunnelse for oppdateringen. Denne funksjonen for preferanser omfatter ikke virksomhetsopplysningene. Bruk [Virksomhetsopplysninger](../company/) for å endre navn.
