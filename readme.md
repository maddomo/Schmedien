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
```

├── @angular-devkit/build-angular@19.2.12

├── @angular-eslint/builder@19.4.0

├── @angular-eslint/eslint-plugin-template@19.4.0

├── @angular-eslint/eslint-plugin@19.4.0

├── @angular-eslint/schematics@19.4.0

├── @angular-eslint/template-parser@19.4.0

├── @angular/animations@19.2.11

├── @angular/cli@19.2.12

├── @angular/common@19.2.11

├── @angular/compiler-cli@19.2.11

├── @angular/compiler@19.2.11

├── @angular/core@19.2.11

├── @angular/forms@19.2.11

├── @angular/language-service@19.2.11

├── @angular/platform-browser-dynamic@19.2.11

├── @angular/platform-browser@19.2.11

├── @angular/router@19.2.11

├── @capacitor/android@7.2.0

├── @capacitor/app@7.0.1

├── @capacitor/cli@7.2.0

├── @capacitor/core@7.2.0

├── @capacitor/haptics@7.0.1

├── @capacitor/ios@7.2.0

├── @capacitor/keyboard@7.0.1

├── @capacitor/share@7.0.1

├── @ionic/angular-toolkit@12.2.0

├── @ionic/angular@8.5.7

├── @supabase/supabase-js@2.49.8

├── @types/jasmine@5.1.8

├── @typescript-eslint/eslint-plugin@8.32.1

├── @typescript-eslint/parser@8.32.1

├── base64-arraybuffer@1.0.2

├── dotenv-webpack@8.1.0

├── eslint-plugin-import@2.31.0

├── eslint-plugin-jsdoc@48.11.0

├── eslint-plugin-prefer-arrow@1.2.2

├── eslint@9.27.0

├── ionicons@7.4.0

├── jasmine-core@5.1.2

├── jasmine-spec-reporter@5.0.2

├── karma-chrome-launcher@3.2.0

├── karma-coverage@2.2.1

├── karma-jasmine-html-reporter@2.1.0

├── karma-jasmine@5.1.0

├── karma@6.4.4

├── rxjs@7.8.2

├── swiper@11.2.8

├── tslib@2.8.1

├── typescript@5.6.3

└── zone.js@0.15.0

node version - v23.10.0
```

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

│ │ ├── app.routes.ts

│ │ ├── auth --> sign-in/up Komponenten

│ │ ├── components --> navbar, card

│ │ ├── dashboard

│ │ ├── home

│ │ ├── landingpage

│ │ ├── mediadetails

│ │ ├── medialist

│ │ ├── mediaupload

│ │ ├── profile

│ │ ├── reviewdetails

│ │ ├── supabase --> Database Queries, Edge Function, Image Service, Auth Service

│ │ ├── trade

│ │ └── types.ts

│ ├── assets --> svgs

│ ├── environments --> Supabaseanon Key, Supabase Url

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

Die Anwendung basiert auf einer serverlosen Architektur, bei der das Frontend vollständig in Angular in Kombination mit Ionic umgesetzt ist. Dadurch kann die App sowohl als Webanwendung als auch als mobile Anwendung plattformübergreifend betrieben werden. Als Backend kommt Supabase zum Einsatz – ein Backend-as-a-Service, das zentral wichtige Dienste wie Authentifizierung, Datenbankzugriff und Datei-Storage bereitstellt.

Frontend:

    • Realisiert mit Angular und dem UI-Framework Ionic
    • Verantwortlich für Benutzeroberfläche, Navigation, Formularvalidierung (z. B. bei der Registrierung) und Datenanzeige.
    • Verarbeitet Rückmeldungen an den Nutzer per Toast-Nachrichten

Backend:

    • Supabase Auth: Für Registrierung, Login Session-Verwaltung und Nutzerkonten.
    • PostgreSQL-Datenbank: Zur Speicherung aller Anwendungsdaten, etwa Medien, Bewertungen, Benutzerprofile usw.
    • Supabase Storage: Für das Abrufen von Mediendateien, Medienlisten, Userdaten
    • Supabase Client SDK (@supabase/supabase-js): Wird direkt im Angular-Frontend eingebunden und ermöglicht eine direkte Kommunikation mit allen Supabase-Diensten.
    • Supabase Edge Function: Wird verwendet, um den Upload von Mediendateien serverseitig zu verarbeiten.
    • Realtime function: ....

### Kommunikation

## Umgesetzte Anforderungen

[X] Anzeigen der Reviews von allen Usern

[X] Bücher, Filme und Serien bewerten

[X] Bewertung hochladen und mit anderen teilen

[X] Favoriten/ Merklisten erstellen

[X] Tauschanfragen senden

[X] Listen teilen
