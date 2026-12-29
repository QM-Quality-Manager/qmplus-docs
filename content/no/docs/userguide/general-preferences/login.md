---
title: "Velg overskriften brukerne ser ved innlogging"
linkTitle: "Innloggingstittel"
description: "Se de to trinnene i innloggingen, legg inn en egen overskrift og gå tilbake til virksomhetens visningsnavn."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["Generelle innstillinger","Innlogging","Administrasjon"]
preview_image: "title.png"
weight: 3
group: 0
---

## Se de to trinnene {#steps}

En skole vil vise *Velkommen til Demokommune* over brukernavnet. De ansatte skal fortsatt skrive *demokommune* for å finne virksomheten.

1. På første side skriver brukeren **Virksomhetsnavn ved innlogging** i feltet **Organisasjon** og velger **Neste**. En lenke til en bestemt virksomhet kan hoppe over dette trinnet.
2. Når QM+ har funnet virksomheten, vises **Innloggingstittel** hvis den er fylt ut. Ellers vises **Virksomhetens visningsnavn**.

![Feltet Organisasjon med demokommune over knappen Neste](organisation.png "Her trenger QM+ virksomhetsnavnet ved innlogging. Velkomstteksten kommer på neste side.")

## Legg inn en egen overskrift {#set}

Åpne [Generell](https://qmplus.app/module/admin/preferences/general) og rull forbi **Virksomhetsopplysninger**. Skriv *Velkommen til Demokommune* under **Innloggingstittel**. Bruk en kort tekst som alle som besøker innloggingssiden, kan se. Feltet lagrer én overskrift. Velg en tekst som fungerer for brukerne på tvers av språk.

![Feltet Innloggingstittel med teksten Velkommen til Demokommune](title.png "Slik endrer du overskriften og beholder virksomhetsnavnet ved innlogging.")

Velg **Lagre endringer**.

## Kontroller resultatet eller bruk visningsnavnet igjen {#verify}

Åpne innloggingssiden i et privat nettleservindu. Skriv *demokommune* og velg **Neste**. Du kan sjekke overskriften uten å oppgi passord.

![Velkommen til Demokommune over feltene for brukernavn og passord](sign-in.png "De ansatte ser velkomstteksten når du har lagt inn en egen tittel.")

Vil du vise visningsnavnet igjen, tømmer du **Innloggingstittel**, velger **Lagre endringer** og gjentar kontrollen. QM+ regner en tittel med bare mellomrom som tom. En egen tittel kan skjule en senere endring av visningsnavnet helt til du tømmer feltet.

![Demokommune over feltene for brukernavn og passord etter at tittelen er fjernet](fallback.png "Når tittelen er tom, vises virksomhetens visningsnavn.")

Finner ikke brukeren virksomheten på første side, [sjekk virksomhetsnavnet ved innlogging](../company/#verify). Er overskriften riktig, men innloggingen mislykkes, [sjekk innloggingshistorikken](../../security/).
