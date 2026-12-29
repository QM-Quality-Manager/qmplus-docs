---
title: "Endre eller deaktivere en gruppe"
linkTitle: "Endringer og feilsøking"
description: "Bytt ut et medlem, ta en gruppe ut av bruk og finn årsaken når en gruppe mangler eller en handling er låst."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Brukergrupper","Administrasjon","Medlemskap","MCP"]
preview_image: "inactive.png"
weight: 7
group: 2
---

## Bytt ut et medlem {#edit}

Åpne [Grupper](https://qmplus.app/module/admin/user/groups) og velg raden. For **Spesifikke brukere** fjerner du et navn med **×**, trykker på **Velg brukere** og legger til den nye personen. For **Spørring** sjekker du [lagrede filtre](../query/#verify) og personens avdelinger, brukertyper og roller.

![Eksisterende gruppe med to medlemmer og Oppdater nederst](members.png "Når du fjerner et medlem, beholder personen en eventuell separat tildeling som administrator.")

Velg **Oppdater**, åpne raden igjen og kontroller resultatet. Skal du fjerne tilgang, må du også sjekke om personen administrerer gruppen eller oppfyller kravet gjennom en annen tillatt gruppe. Se over eksisterende høringer og revisjoner separat.

## Deaktiver eller aktiver på nytt {#status}

1. Sjekk hvor gruppen er i bruk. Hvis en mappe bare bruker denne gruppen, kan du [endre gruppetildelingen på mappen](../folders/#change) først hvis leserne skal beholde tilgangen.
2. Finn riktig rad under **Aktiv** og velg **Deaktiver** i kolonnen **Status**. Da endres statusen til gruppen. Brukerkontoene forblir aktive.
3. Velg **Inaktiv** og søk etter gruppen. For å bruke den på nytt velger du **Aktiver** på raden. Sjekk deretter **Aktiv** og aktuelle mapper.

![Filteret Inaktiv med statusknappen ved den tidligere arbeidsgruppen](inactive.png "Du kan finne igjen en inaktiv gruppe. Den vises ikke lenger i velgere for aktive grupper.")

Deaktivering lar eksisterende gruppetildelinger på mapper stå. Den inaktive gruppen gir ikke lenger leserne tilgang. Når du aktiverer gruppen på nytt, kan tilgangen komme tilbake via de samme tildelingene.

## Finn årsaken når en gruppe mangler eller er låst {#troubleshoot}

| Problem | Hva bør du sjekke? |
| --- | --- |
| Jeg kan administrere brukere, men ser ikke Grupper | Sjekk [tillatelse 11200](../../../references/permissions/#role-11200) på gjeldende konto og brukertype. |
| Raden har en lås og kan ikke åpnes | Sjekk hvem som står under [Gruppeadministratorer](../administrators/). |
| Gruppen mangler i en velger | Sjekk aktiv status, gjeldende avdeling, synlighet og søketekst. En synlig gruppe kan være utilgjengelig for [tildeling på en mappe](../folders/#change). |
| Jeg får ikke lagret gruppen | La skjemaet stå åpent og sjekk administratorlisten og tilgangen din. Hvis QM+ sier at gruppen ble lagret, men listen ikke kunne oppdateres, laster du listen på nytt før du prøver å opprette gruppen igjen. |
| En leser mangler ett dokument | Sjekk [alle plasseringer og overordnede mapper](../access/#check). |
| Forhåndsvisningen og deltakerlisten er ulike | Sjekk [hvordan deltakerne ble valgt](../reviews/#recipients) og om gruppen ble endret etter opprettelsen. |

## Hvis virksomheten bruker MCP {#mcp}

Med [MCP aktivert og tilkoblet](../../tokens-workspace/connect/) kan en godkjent klient slå opp grupper, sammenligne navngitte medlemmer med faktisk medlemskap og opprette eller oppdatere grupper. Be om **faktiske medlemmer** når du trenger personene som oppfyller kravene nå. En liste med navngitte brukere kan ikke beskrive en spørringsgruppe. Tilgang til brukerkatalogen, tillatelser til gruppeadministrasjon og reglene for beskyttede grupper gjelder fortsatt.
