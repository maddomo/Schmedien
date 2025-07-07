import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { register } from 'swiper/element/bundle';
import { Router } from '@angular/router';

register();

/**
 * Landingpage-Komponente
 *
 * Diese Seite dient als Einstiegspunkt der App für Benutzer, die entweder nicht eingeloggt sind
 * oder noch keinen Account besitzen.
 *
 * Die Landingpage beinhaltet ein Karussell (Swiper), dass das App-Konzept in drei Slides vorstellt.
 * So bekommt der Benutzer eine kurze Einführung in die Funktionen und Vorteile der Anwendung.
 *
 * Am unteren Rand der Seite befinden sich Buttons, über die sich der Benutzer entweder
 * in ein bestehendes Konto einloggen oder ein neues Konto registrieren kann.
 */

@Component({
  selector: 'app-landingpage',
  templateUrl: './landingpage.page.html',
  styleUrls: ['./landingpage.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class LandingpagePage implements OnInit {
  constructor(public router: Router) {}

  /*Zum Navigieren zum Konto erstellen oder zum login*/
  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  ngOnInit() {}
}
