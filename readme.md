# Bücher- oder Medienwaltung

## Einleitung

Schmedien ist eine mobile Web-Applikation zur Verwaltung verschiedener Medientypen wie Filme, Serien und Bücher. Die Anwendung ermöglicht es Nutzern, Medien hinzuzufügen, zu löschen und zu bewerten. Über die Plattform können Reviews erstellt, hochgeladen und mit anderen geteilt werden.

Die App bietet folgende Hauptfunktionen:
• Ein Dashboard, das die Reviews aller Nutzern anzeigt
• Listen (Favouritenliste), in der Medien gespeichert werden können
• Eine Funktion zum Hinzufügen neuer Medien
• Die Möglichkeit, Tauschanfragen zwischen Nutzern zu stellen
• Eine Seite für Profil mit Profileinstellung und anzeigen der eigene Reviews

Diese Dokumentation richtet sich an Nutzer, Entwickler und Administratoren, die die Funktionen und Möglichkeiten von Schmedien besser verstehen, anpassen oder erweitern möchten. Sie gibt einen Überblick über die Technische Umsetzung, Architektur und Anforderungen umgesetzt worden.

## Technische Umsetzung

### Verwendete Technologien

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
├── @capacitor/camera@7.0.1
├── @capacitor/cli@7.2.0
├── @capacitor/core@7.2.0
├── @capacitor/haptics@7.0.1
├── @capacitor/ios@7.2.0
├── @capacitor/keyboard@7.0.1
├── @capacitor/share@7.0.1
├── @capacitor/status-bar@7.0.1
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

### Entwicklungsumgebung einrichten

## Umgesetzte Anforderungen

[X] Anzeigen der Reviews von allen Usern
[X] Bücher, Filme und Serien bewerten
[X] Bewertung hochladen und mit anderen teilen
[X] Favoriten/ Merklisten erstellen
[X] Tauschanfragen senden
[X] Listen teilen
