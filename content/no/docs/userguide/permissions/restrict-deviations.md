---
title: "Begrens tilgangen til nye avvik til ett team"
linkTitle: "Skjerm nye avvik"
description: "Knytt en egendefinert rolle til et skjema og en brukertype. Velg hvem som kan melde avvik, og sjekk hvem som kan finne meldingen og åpne saken."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Avvik","Egendefinerte tillatelser","Brukerdefinerte roller","Skjematilgang","Tillatelser for nye meldinger","Brukertyper","Saksbehandling"]
preview_image: "form-roles.png"
audience: "admin"
tutorial: true
weight: 5
group: 1
search_terms: ["Skjermede avvik", "Skjerm nye avvik"]
---

Sam og Alex behandler vanligvis de samme avvikene i avdelingen. Nå skal et mindre team bruke skjemaet *Meld avvik*. Sam er med i teamet. Alex skal fortsatt behandle vanlige avvik, men skal ikke kunne åpne sakene til det nye teamet.

Bruk **én egendefinert rolle**, *Skjermede avvik*, på skjemaet og på [brukertypen *Avviksteam*](../../user-types/create/). På skjemaet angir du hvilken rolle som kreves. Via brukertypen gir du medlemmene i teamet denne rollen. Behold systemtillatelsene teamet bruker for å finne og behandle meldinger.

## Velg hvem som skal kunne melde avvik {#choose}

| Hvem kan melde? | På skjemaet | På nye meldinger |
| --- | --- | --- |
| Bare teamet | Velg *Skjermede avvik*. | Slå på bryteren og velg *Skjermede avvik*. |
| Også andre ansatte | Behold den vanlige tilgangen til skjemaet. | Slå på bryteren og velg *Skjermede avvik*. |

I begge oppsettene skal teamet behandle avvikene. Vi viser først hvordan du gir bare teamet tilgang til skjemaet. Skal flere kunne melde, bruker du [det andre oppsettet](#staff).

## Opprett rollen én gang {#role}

1. Åpne [Administrator → Brukere og avdelinger → Tillatelser](https://qmplus.app/module/admin/user-management/permissions). Søk etter *Skjermede avvik* under **Egendefinerte tillatelser**. Finnes rollen allerede, bør du [sjekke hvem som har den](../associations/) før du bruker den.
2. Velg **Ny** for å opprette en rolle. Skriv *Skjermede avvik* i **Tillatelsesnavn**. Bruk *Restricted deviations* som engelsk navn på samme rolle.
3. Velg avdeling under **Avdeling og synlighet**. Med den lille velgeren ved siden av avdelingen bestemmer du om underavdelingene skal være med.
4. Velg **Opprett ny tillatelse** og finn rollen under **Aktiv**. Ingen har fått den nye rollen ennå.

![Ny tillatelse med navnet Skjermede avvik og valg av synlighet ved siden av avdelingen](restricted-role.png "Synligheten bestemmer hvor rollen er tilgjengelig. Du tildeler den til teamet i et eget trinn.")

## Velg rollen begge steder på skjemaet {#form}

Åpne [Skjemaer](https://qmplus.app/module/admin/forms-hub/forms) og velg *Meld avvik*. Trenger du et nytt skjema, [lager du avviksskjemaet](../../incident-forms/forms/) først. Bla ned til **Tillatelser** under **Oversikt**. De to knappene **Konfigurer tillatelser** har ulike oppgaver.

1. Ved **Skjematilgangsroller** velger du **Konfigurer tillatelser → Tilpasset**. Merk *Skjermede avvik* og velg **Lagre (1 valgt)**. I eksemplet er listen tom fra før. På et eksisterende skjema bør du gå gjennom andre roller før du endrer hvem som kan melde.
2. Under **Tillatelser for nye meldinger** slår du på **Legg til roller på meldinger ved opprettelse**. Da blir den nederste knappen tilgjengelig.
3. Velg **Konfigurer tillatelser** ved **Egendefinerte roller for nye meldinger**. Merk den samme rollen, *Skjermede avvik*, og lagre valget.
4. Åpne **Tilpasset** i den øverste delen. Sjekk at rollen vises både der og under bryteren. Velg **Lagre** øverst. Sjekk versjon og publiseringsstatus i skjemalisten og åpne skjemaet igjen.

![Skjermede avvik vises både under Skjematilgangsroller og under Egendefinerte roller for nye meldinger med bryteren på](form-roles.png "Når bare teamet skal melde, skal du se samme navn to ganger. Øverst styrer rollen hvem som kan bruke skjemaet. Nederst får nye meldinger rollen.")

**Hva skjer når bryteren er av?** Nye meldinger arver som standard skjematilgangsrollene. Slår du på bryteren, bruker QM+ i stedet den nederste listen. Er bryteren på og listen tom, får nye meldinger ingen standardrolle fra skjemaet. Endringen påvirker ikke hvilke roller som er lagret på tidligere meldinger. Sjekk en eldre sak separat. Dagens skjematillatelser kan også påvirke hvem som får åpne den.

## Gi teamet rollen {#type}

1. Åpne [Brukertyper](https://qmplus.app/module/admin/user-management/usertypes) og velg *Avviksteam*. Sjekk at alle med denne brukertypen skal ha rollen. Skal bare noen av dem ha den, kan du [opprette en egen brukertype](../../user-types/create/).
2. Under **Oversikt** velger du **Konfigurer tillatelser → Tilpasset**. Tøm eventuelle tidligere søk. Kryss av for *Skjermede avvik*. Behold systemtillatelsene teamet har fra før.
3. Lagre valget og velg deretter **Lagre** på selve brukertypen. [Tildel brukertypen til Sam i riktig avdeling](../../users/access/#assign). La Alex beholde den vanlige brukertypen for saksbehandlere.

![Skjermede avvik er valgt under Tilpasset på brukertypen med fire valgte roller totalt](assign-role.png "Antallet omfatter de tre systemtillatelsene fra eksemplet med brukertypen og den nye egendefinerte rollen.")

Åpne **Info** for *Skjermede avvik* under [Tillatelser](https://qmplus.app/module/admin/user-management/permissions). Gå til **Rolletilknytninger → Skjemaer** og se etter *Standardrolle for nye meldinger*. Skal bare teamet kunne melde, ser du også etter *Skjemarettighet*. Sjekk at *Avviksteam* står under **Brukertyper**. Under **Brukere** skal Sam ha rollen **Via brukertype**. Sjekk om Alex har fått rollen ved **Direkte tildeling** eller via en annen brukertype.

**Sjekk også hvem saken går til.** Å gi teamet tilgang er ikke nok til å fordele saken. En [saksbehandlerregel](../../rules-workspace/rule-types/#roles) med egne roller kan erstatte standardrollene fra skjemaet når regelen gir treff. En regel uten roller beholder de arvede rollene.

## Kontroller resultatet med to saksbehandlere {#verify}

Bruk oppdiktede opplysninger før dere registrerer noe sensitivt. Be en tredje person som har tilgang til skjemaet om å sende inn en **ny** melding kalt *Test A – løst rekkverk*. Noter nummeret og lenken til saken etter at den er fordelt. Forhåndsvisning oppretter ingen melding. Bruk et vanlig avvik, *Test B*, i samme avdeling som sammenligningsgrunnlag.

Velg to vanlige saksbehandlere som begge kan åpne *Test B*. Bruk samme avdeling, systemtillatelser og filtre. Bare Sams aktive brukertype skal ha den egendefinerte rollen. Ingen av de to skal ha meldt avviket, følge saken eller ha tilgang via intern deling.

| Kontroll | Sam med rollen | Alex uten rollen |
| --- | --- | --- |
| Åpne skjemaet | Kan melde | Kan ikke bruke teamets interne skjema. Kan melde i oppsettet for ansatte hvis øvrige tillatelser er på plass. |
| Finn *Test B* i [Arkiv → Meldinger](https://qmplus.app/module/case/message) og åpne meldingen | Kan åpne | Kan åpne |
| Søk etter nummeret til *Test A* | Skal finne meldingen | Skal ikke finne meldingen med vanlig saksbehandlertilgang |
| Åpne den direkte lenken til saken for *Test A* etter fordeling | Skal kunne åpne saken | Skal få avslag på tilgang |

Hvis én av dem ikke kan åpne *Test B*, sjekker du [arkivfiltrene og avdelingen](../../case-handling/archive/) først. Et tomt søkeresultat alene viser ikke om saken er skjermet.

## La andre ansatte melde avvik ved behov {#staff}

Skal en lærer kunne melde et avvik som Sam skal behandle, beholder du lærerens vanlige tilgang under **Skjematilgangsroller**. Utelat *Skjermede avvik* der. Behold bryteren på og rollen valgt under **Tillatelser for nye meldinger**. Lagre skjemaet. Prøv med en melder utenfor teamet og sjekk separat hva melderen kan se av sin egen melding.

![Skjema uten ekstra rolle øverst og med Skjermede avvik valgt for nye meldinger](entry-only.png "Her har skjemaet ingen ekstra rollekrav. Vanlige skjema- og avdelingstillatelser gjelder fortsatt. Teamets rolle vises bare under bryteren.")

[Gi teamet rollen](#type) og [kjør testen med to saksbehandlere](#verify) på en ny melding fra læreren.

## Hvis tilgangen avviker fra tabellen {#troubleshoot}

- **Sam får ikke åpnet saken.** Sjekk aktiv brukertype, avdeling, skjematilgangsroller, [saksfiltre](../../user-types/filters/#cases) og alle rollene på saken. Vanlige saksbehandlere må ha alle rollene saken krever.
- **Resultatet endrer seg etter fordeling.** [Finn regelen som ga treff](../../rules-workspace/simulate/), sjekk rollene og prøv på nytt med en ny melding.
- **Alex ser en melding eller et vedlegg.** Sjekk om Alex meldte avviket, om noen meldte på vegne av Alex, eller om Alex følger saken. Intern deling kan også gi tilgang i de aktuelle avdelingene. Sjekk [Se alle meldinger · 57](../../../references/permissions/#role-57) og [Se andre brukeres saker · 88](../../../references/permissions/#role-88). Arkivet, den opprinnelige meldingen og hele saken har egne tilgangskontroller. Prøv også lenken til saken. En superadministrator i QM+ kan åpne saken uten å ha alle rollene.
- **En person slutter i teamet.** Sjekk [alle kilder til rollen](../associations/#users) på profilen, også direkte tildelinger. Fjerner du rollen fra den felles brukertypen, påvirker det hele teamet. [Deaktivering av rollen](../custom/#status) lar begrensningene på eksisterende innhold stå.

[Hvorfor kan en lærer melde et avvik som et mindre team behandler?](../../../explanation/form-and-case-access/) [Sammenlign valgene for nye meldinger](../../../references/custom_permissions/#oversikt).
