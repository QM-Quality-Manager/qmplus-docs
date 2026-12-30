---
title: "Koble arbeidsflyter i den tidligere designeren"
earlier: true
description: "Opprett en arbeidsflyt for meldinger og en for tiltak. Koble dem sammen med en overgang."
weight: 100
draft: false
toc: true
date: 2026-06-20
lastmod: 2026-12-30
tags: ["Arbeidsflyt", "Tiltak"]
---

> Bildene viser en tidligere versjon. I dagens [arbeidsflytdesigner](../../userguide/workflow-designer/) kan du [opprette en arbeidsflyt](../../userguide/workflow-designer/first-workflow/) og [koble arbeidsflyter sammen](../../userguide/workflow-designer/linked-workflows/).

## Tiltaksarbeidsflyt

Vi skal opprette to arbeidsflyter i denne veiledningen. Den første er en tiltaksarbeidsflyt som håndterer tiltak som oppstår fra registrerte meldinger.

1. Start med å klikke på `Admin`-menyen på venstre side. Dette åpner `Admin`-menyen.
2. Klikk deretter på `Workflows` for å gå til oversikten over arbeidsflyter.
3. Klikk på `New Workflow` for å starte opprettelsen av en ny arbeidsflyt.

{{< zoomableImage src="images/workflow/workflow_1.png" caption="Dialog for ny arbeidsflyt" >}}

La oss fylle inn tittel og entitetstype for arbeidsflyten.

1. Skriv `Action` i feltet `Workflow title`.
2. Velg entitetstypen `Action` i nedtrekkslisten `Entity type`.

Nå kan vi bygge selve arbeidsflyten. Klikk på fanen `Table`.

{{< zoomableImage src="images/workflow/workflow_2.png" caption="Tabelldialog for ny arbeidsflyt" >}}

Det er tre hoveddeler når du oppretter en ny arbeidsflyt.

### Statuser

Statuser representerer tilstander i en prosess. Et eksempel på en tilstand kan være `New` for en ny sak og `Closed` for en lukket tilstand.

Klikk på `Create status` for å åpne dialogen `New status`.

{{< zoomableImage src="images/workflow/workflow_3.png" caption="Dialog for ny status i arbeidsflyt" >}}

Vi skal opprette tre nye statuser for `Action`-arbeidsflyten.

1. Skriv `Open` i feltet `Status name`.
2. Velg gruppen `Open`.
3. Klikk på `Save Changes` for å lagre den nye statusen.

Gjenta dette, men denne gangen:

1. Skriv `Being worked on` i feltet `Status name`.
2. Velg gruppen `In progress`.
3. Klikk på `Save Changes` for å lagre den nye statusen.

Til slutt oppretter vi lukkestatusen.

1. Skriv `Closed` i feltet `Status name`.
2. Velg gruppen `Closed`.
3. Klikk på `Save Changes` for å lagre den nye statusen.

Se [Statusgrupper](#status-groups) i oversikten for den tidligere designeren.

Du bør nå ha en visning som ligner på dette.

{{< zoomableImage src="images/workflow/workflow_4.png" caption="Tabellvisning for arbeidsflyt med tre statuser" >}}

Klikk til slutt på `Save` øverst til høyre for å lagre hele arbeidsflyten.

### Dialoger

En dialog representerer et sett med felt som sluttbrukeren kan fylle ut for å samle inn informasjon eller utløse handlinger ved statusendring for en sak, altså en overgang. Dialoger knyttes til overganger.

La oss opprette en dialog som gjør det mulig å tildele oppgaver og legge inn en kommentar ved overgang i saken.

1. Klikk på `Create Dialog` for å åpne den nye dialogen.

   {{< zoomableImage src="images/workflow/workflow_5.png" caption="Opprett ny dialog i arbeidsflyt" >}}

2. Sett `Dialog name` til `Task assignment`.

   La oss se på hvilke felttyper vi kan legge til i dialogen og hva de betyr.

3. Klikk på `Add field`.

   {{< zoomableImage src="images/workflow/workflow_6.png" caption="Legg felt til dialog i arbeidsflyt" >}}

   Se [Dialogfelt](#dialog-fields) i oversikten for den tidligere designeren.

4. Legg til et felt av typen `Task Assignment` i `Dialog`. Bruk `Due date`, `Planned start date` og `Planned hours`. Sett nedtrekkslisten `Case participant type` til `Case Participator`. La `Required` være avkrysset av.

5. Legg til et felt av typen `Comment` i `Dialog`. La `Required` være avkrysset av.

6. Klikk på `Save Changes` for å legge dialogen til arbeidsflyten.

Deretter oppretter vi en godkjenningsdialog.

1. Klikk på `Create Dialog` for å åpne den nye dialogen.
2. Sett `Dialog name` til `Approval`.
3. Legg til et felt av typen `Acknowledgement` i `Dialog`. La `Required` være avkrysset av.
4. Legg til et felt av typen `Comment` i `Dialog`. La `Required` være avkrysset av.
5. Klikk på `Save Changes` for å legge dialogen til arbeidsflyten.

Arbeidsflytskjermen skal nå se omtrent slik ut.

{{< zoomableImage src="images/workflow/workflow_7.png" caption="Dialogoversikt i arbeidsflyt" >}}

Klikk til slutt på `Save` øverst til høyre for å lagre hele arbeidsflyten.

### Overganger

En overgang representerer en endring mellom to statuser. Et eksempel er at du flytter en sak fra statusen `Open` til statusen `Being worked on`.

En overgang kan ha en valgfri dialog knyttet til seg for å samle inn informasjon som en del av overgangen.

Når vi snakker om overganger bruker vi `source` som startstatus og `target` som sluttstatus.

Se [Virkninger av en overgang](#transition-effects) i oversikten for den tidligere designeren.

La oss lage en tabell som viser overgangene vi skal bygge.

| Fra status | Til status | Dialog | Beskrivelse |
| --- | --- | ---- | ---- |
| `Open` | `Being worked on` | `Task assignment` | Lar oss flytte en sak til statusgruppen in progress. |
| `Being worked on` | `Being worked on` | `Task assignment` | Lar oss holde saken i statusgruppen in progress og samtidig registrere ny informasjon. |
| `Being worked on` | `Closed` | `Approval` | Lar oss flytte en sak til lukket status. |

Klikk på `Create Transition` for å åpne dialogen for å opprette en overgang.

{{< zoomableImage src="images/workflow/workflow_8.png" caption="Opprett ny overgang i arbeidsflyt" >}}

#### Bygg Open til Being worked on

1. Fyll inn `Transition name` med `Start work`.
2. Velg `Open` som `From status` og `Being worked on` som `To status`.
3. Velg dialogen `Task assignment`.
4. Klikk på `Save changes`.

#### Being worked on til Being worked on

1. Fyll inn `Transition name` med `Being worked on`.
2. Velg `Being worked on` som `From status` og `Being worked on` som `To status`.
3. Velg dialogen `Task assignment`.
4. Klikk på `Save changes`.

#### Being worked on til Closed

1. Fyll inn `Transition name` med `Close`.
2. Velg `Being worked on` som `From status` og `Close` som `To status`.
3. Velg dialogen `Approval`.
4. Klikk på `Save changes`.

Klikk til slutt på `Save` øverst til høyre for å lagre hele arbeidsflyten.

Du skal nå ha en arbeidsflyt som ser slik ut.

{{< zoomableImage src="images/workflow/workflow_9.png" caption="Komplett arbeidsflyttabell" >}}

### Fullfør tiltaksarbeidsflyten

Klikk til slutt på fanen `General` og sett `Start case status` til `Open` og `Close case status` til `Close`. Disse valgene markerer start- og sluttpunktene i arbeidsflyten.

{{< zoomableImage src="images/workflow/workflow_11.png" caption="Komplett arbeidsflyt" >}}

Klikk til slutt på `Save` for å lagre hele arbeidsflyten.

### Graf

Til slutt kan vi se en grafisk representasjon av arbeidsflyten ved å klikke på fanen `Graph`. Når du klikker på fanen, vises noe som ligner på dette.

{{< zoomableImage src="images/workflow/workflow_10.png" caption="Grafisk representasjon av arbeidsflyt" >}}

## Meldingsarbeidsflyt

Deretter skal vi bygge en meldingsarbeidsflyt. La oss beskrive hva vi planlegger å bygge, og følge stegene over for å opprette statuser, dialoger og overganger.

1. Klikk på `New workflow`.
2. Skriv `Message` i `Workflow title`.
3. Velg entitetstypen `Message` i nedtrekkslisten `Entity type`.

### Statuser

Vi skal opprette følgende statuser.

| Navn | Gruppetype | Beskrivelse |
| --- | --- | --- |
| `Open` | `Open` | Starttilstanden for en ny sak. |
| `Being worked on` | `In progress` | Saken er under arbeid. |
| `To action` | `In action process` | Tiltaket som kommer fra meldingen er under arbeid. |
| `Closed` | `Closed` | Vi er ferdige med å arbeide med meldingen. |

### Dialoger

Vi skal bygge følgende dialoger.

#### Assign case

La oss opprette en dialog for å tildele saken.

1. Klikk på `Create Dialog` for å åpne den nye dialogen.
2. Sett `Dialog name` til `Assign case`.
3. Legg til et felt av typen `Task Assignment` i `Dialog`. La `Required` være avkrysset av.
4. Legg til et felt av typen `Comment` i `Dialog`. La `Required` være avkrysset av.
5. Klikk på `Save Changes` for å legge dialogen til arbeidsflyten.

#### Create action

La oss opprette en dialog for å opprette tiltak.

1. Klikk på `Create Dialog` for å åpne den nye dialogen.
2. Sett `Dialog name` til `Create action`.
3. Legg til et felt av typen `Action Name` i `Dialog`. La `Required` være krysset av.
4. Legg til et felt av typen `Task assignment` i `Dialog`. La `Required` være avkrysset av.
5. Legg til et felt av typen `Comment` i `Dialog`. La `Required` være avkrysset av.
6. Klikk på `Save Changes` for å legge dialogen til arbeidsflyten.

#### Close

La oss opprette en dialog for lukking.

1. Klikk på `Create Dialog` for å åpne den nye dialogen.
2. Sett `Dialog name` til `Close`.
3. Legg til et felt av typen `Acknowlegement` i `Dialog`. La `Required` være krysset av.
4. Legg til et felt av typen `Comment` i `Dialog`. La `Required` være avkrysset av.
5. Klikk på `Save Changes` for å legge dialogen til arbeidsflyten.

Til slutt skal arbeidsflyten se omtrent slik ut.

{{< zoomableImage src="images/workflow/workflow_12.png" caption="Dialogoversikt for arbeidsflyt" >}}

### Overganger

Vi legger til følgende overganger i arbeidsflyten.

| Navn | Fra status | Til status | Dialog | Beskrivelse |
| --- |--- | --- | ---- | ---- |
| **Open** | `Open` | `Being worked on` | `Assign case` | Lar oss flytte en sak til statusgruppen in progress. |
| **Being worked on** | `Being worked on` | `Being worked on` | `Assign case` | Lar oss holde saken i statusgruppen in progress og registrere ny informasjon. |
| **To action** | `Being worked on` | `To action` | `Create action` | Lar oss flytte saken til en tiltaksprosess. |
| **To action** | `To action` | `To action` | `Create action` | Lar oss opprette flere tiltak fra en gitt melding. |
| **Being worked on** | `To action` | `Being worked on` | `Assign case` | Flytter meldingen tilbake til Being worked on. |
| **Close** | `Being worked on` | `Closed` | `Close` | Lukker meldingssaken. |
| **Close** | `To action` | `Closed` | `Close` | Lukker meldingssaken. |

{{< zoomableImage src="images/workflow/workflow_13.png" caption="Overgangsoversikt for arbeidsflyt" >}}

## Oppslag for den tidligere designeren {#reference}

Tabellene gjelder versjonen på bildene. Se [ordlisten for arbeidsflyter](../../userguide/workflow-designer/glossary/) for dagens begreper.

### Statusgrupper {#status-groups}

| Statusgruppe | Beskrivelse |
| --- | --- |
| `Open` | En sak er nylig åpnet. Dette brukes i praksis til å markere at en ny sak starter. |
| `Unprocessed` | En sak er opprettet, men er ikke åpnet av en saksbehandler ennå. |
| `In progress` | En sak er under arbeid. |
| `In action process` | En sak har startet en tiltaksprosess og venter på at den skal løses. |
| `Closed` | En sak er lukket. |
| `Deleted` | En sak er slettet. |

### Dialogfelt {#dialog-fields}

| Felttype | Utløser handlinger | Beskrivelse |
| --- | --- | --- |
| `Textfield` | Nei | Et enkelt fritekstfelt på én linje. |
| `Textarea` | Nei | Et større tekstområde for fritekst. |
| `Text Editor` | | Et tekstområde med enkel formatering for fritekst. |
| `Number` | Nei | Innskriving av numerisk verdi. |
| `Date` | Nei | Angivelse av dato. |
| `Perform Task` | Ja | Et felt som lar deg angi hvem som utførte oppgaven. |
| `Action Name` | Ja | Tittelfeltet som brukes når det opprettes en ny `Action` ved overgang til en tilstand i gruppen `In action process`. |
| `Comment` | Ja | Lar brukeren kommentere overgangen mellom statuser og angi hvem som skal varsles om kommentaren. |
| `Acknowledgement` | Ja | Lar brukeren bekrefte at bestemte brukere har utført oppgavene sine. |
| `Task Assignment Setup` | Ja | Lar brukeren opprette oppgaver av en bestemt type ved overgang mellom statuser. Du kan også styre om det skal samles inn `Due date`, `Planned hours` og `Planned start date`. |

### Virkninger av en overgang {#transition-effects}

| Statusgruppe | Handlinger |
| --- | --- |
| `Open` | Når en sak flyttes inn i Open-gruppen, kan det utløse varsler til valgt saksbehandler. |
| `Unprocessed` | Kan utløse varsler til mål-saksbehandler. |
| `In progress` | Utløser vanligvis ingen handlinger. |
| `In action process` | Utløser opprettelse av en `Action entry` med egen arbeidsflyt og eventuelle varsler. |
| `Closed` | Kan utløse varsler til mål-saksbehandler. |
| `Deleted` | Kan utløse varsler til mål-saksbehandler. |
