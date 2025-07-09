# Bücher- oder Medienwaltung

## Einleitung

Schmedien ist eine mobile Web-Applikation zur Verwaltung verschiedener Medientypen wie Filme, Serien und Bücher. Die Anwendung ermöglicht es Nutzern, Medien hinzuzufügen, zu löschen und zu bewerten. Über die Plattform können die erstellten Reviews, sowie die Favouritenlisten mit anderen geteilt werden.

Die App bietet folgende Hauptfunktionen:

    - Ein Dashboard, das die Reviews aller Nutzern anzeigt
    - Listen (Favouritenliste), in der Medien gespeichert werden können
    - Eine Funktion zum Hinzufügen neuer Medien
    - Die Möglichkeit, Tauschanfragen zwischen Nutzern zu stellen
    - Eine Seite für Profil mit Profileinstellung und anzeigen der eigene Reviews

Diese Dokumentation richtet sich an Nutzer, Entwickler und Administratoren, die die Funktionen und Möglichkeiten von Schmedien besser verstehen, anpassen oder erweitern möchten. Sie gibt einen Überblick über die Technische Umsetzung, Architektur und Anforderungen umgesetzt worden.

## Technische Umsetzung

### Verwendete Technologien

##### Frontend:

- Ionic
- Angular
- Capacitor
- SupabaseJs Client

##### Backend

- Supabase

### Projekt Struktur

```

├── angular.json

├── Edgefunctions

├── capacitor.config.ts

├── ionic.config.json

├── karma.conf.js

├── package-lock.json

├── package.json

├── readme.md

├── src

│ ├── app --> Queries, UI Komponente & Services

│ │ ├── app.component.html

│ │ ├── app.component.scss

│ │ ├── app.component.spec.ts

│ │ ├── app.component.ts

│ │ ├── app.routes.ts --> App Navigation

│ │ ├── auth --> sign-in/up Komponenten

│ │ ├── components --> navbar, cards

│ │ ├── dashboard

│ │ ├── home

│ │ ├── landingpage

│ │ ├── mediadetails

│ │ ├── medialist

│ │ ├── mediaupload

│ │ ├── profile

│ │ ├── reviewdetails

│ │ ├── supabase --> Database Queries, Edge Function calls, Image Service, Auth Service

│ │ ├── trade

│ │ └── types.ts

│ ├── assets --> svgs

│ ├── environments --> Supabase-Anon Key, Supabase Url

│ │ ├── environment.prod.ts

│ │ └── environment.ts

│ ├── global.scss

│ ├── index.html

│ ├── main.ts

│ ├── polyfills.ts

│ ├── test.ts

│ ├── theme

│ │ └── variables.scss --> UI Farben für Darkmode und Lightmode

│ └── zone-flags.ts

├── tsconfig.app.json

├── tsconfig.json

└── tsconfig.spec.json
```

### Projektstandards

#### Feature hinzufügen:

Um ein neues Feature zu erstellen und hinzuzufügen, muss ein neuer Feature-Branch mit der Namenskonvention “feature/featureName” erstellt werden. Dabei muss beachtet werden, dass der Master-Branche auf dem neuesten Stand ist. Das Feature wird dann ausschließlich auf diesem Branch bearbeitet. Bei Vervollständigung des Features wird eine Merge-Request erstellt, welche dann von mindestens einem anderen Entwickler überprüft wird. Bestehen Merge-Konflikte, müssen diese von dem Feature-Entwickler behoben werden. Sollte das Feature vollständig funktionsfähig sein, kann es anschließend gemerged werden.

#### Dokumentation:

Komponenten und deren anspruchsvolleren Funktionen/Codeabschnitte werden in deutscher Sprache kommentiert.

#### Bennungskonvention:

Die folgenden Benennungskonventionen sind einzuhalten, um eine konsistente Namensgebung von Variablen usw. zu gewährleisten:

    • Variablen: lowerCamelCase
    • Komponenten: lowerCase
    • Funktionen: lowerCamelCase
    • Englische Sprache
    • Sinnvolle Namensgebung achten

### App aufsetzen

#### Supabase aufsetzen in der environment.prod.ts:

```
#Supabase URL
supabaseUrl="URL_TO_SUPABASE"

#Supabase Anon Key
supabaseAnonKey="SUPABASE_ANON_KEY"
```

#### Supabase Secrets in den Einstellugen von Supabase:

Supabase URL “Settings” -> “API”

Anon Key “Settings” -> “API”

### Supabase Edgefunctions:

Im Ordner Edgefunctions finden sie die Edgefunctions
Fügen sie diese in Supabase unter Edgefunctions ein und setzen Sie die richtigen Links im Repository

#### Ionic und Emulator:

Ionic serve: Um die App im Browser zu starten.

Emulator Andriod: Um die App in einem Emulator zu starten, ist erforderlich Android Studio installiert zu haben und folgende Befehle im Terminal von VSCode müssen eingegeben werden.

    • ionic cap add android
    • ionic cap open android --> öffnet Android Studio
    • Dort kannst du die App auf einem Emulator oder physischen Gerät starten.
    • ionic cap sync android --> Aktualisiert das Android-Projekt auf den neusten Stand

## Systemarchitektur

![Schmedien Component Diagram](./Schmedien-Comp-Diag.svg)

Die Anwendung basiert auf Angular in Kombination mit Ionic und verwendet Supabase als BaaS. Dadurch kann die App sowohl als Webanwendung als auch als mobile Anwendung plattformübergreifend betrieben werden. Supabase wird verwendet, um zentral wichtige Dienste wie Authentifizierung, Datenbankzugriff und Datei-Storage bereitzustellen.

Frontend:

    • Realisiert mit Angular und dem UI-Framework Ionic
    • Verantwortlich für Benutzeroberfläche, Navigation, Formularvalidierung (z. B. bei der Registrierung) und Datenanzeige.
    • Verarbeitet Rückmeldungen an den Nutzer per Toast-Nachrichten
    • SupabaseJs-Client für die Kommunikation mit Supabase Diensten

Backend:

    • Supabase Auth: Für Registrierung, Login Session-Verwaltung und Nutzerkonten.
    • PostgreSQL-Datenbank: Zur Speicherung aller Anwendungsdaten, etwa Medien, Bewertungen, Benutzerprofile usw.
    • Supabase Storage: Für das Abrufen und Speichern von Profilbildern
    • Supabase Edge Functions: Werden verwendet, um den Upload von Reviews und Tauschanfragen serverseitig zu verarbeiten. Ruft externe API's auf.
    • Realtime: Erzeugt einen Realtime channel, der im Frontend abonniert wird, um neue Nachrichten sofort anzuzeigen

## Umgesetzte Anforderungen

[X] Anzeigen der Reviews von allen Usern

[X] Bücher, Filme und Serien bewerten

[X] Bewertung hochladen und mit anderen teilen

[X] Favoriten/ Merklisten erstellen

[X] Tauschanfragen senden

[X] Listen teilen

## Nicht umgesetzte Anforderungen

[ ] Gehostetes Backend mit App-launcher

[ ] Benachrichtigunen
