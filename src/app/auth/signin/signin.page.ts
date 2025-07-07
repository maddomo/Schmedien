// Diese Seite ermöglicht die Anmeldung per E-Mail und Passwort mit Validierung und Weiterleitung bei Erfolg.

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonButton,
  IonInput,
  IonGrid,
  IonRow,
  IonInputPasswordToggle,
  IonText,
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/supabase/auth.service';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.page.html',
  styleUrls: ['./signin.page.scss'],
  standalone: true,
  imports: [
    IonText,
    IonRow,
    IonGrid,
    IonInput,
    IonButton,
    IonContent,
    CommonModule,
    FormsModule,
    IonInputPasswordToggle,
  ],
})
export class SigninPage implements OnInit {
  email: string = '';
  password: string = '';
  errors = new Map<string, string>();
  constructor(private router: Router, private authService: AuthService) {}
  async signIn() {
    this.errors.clear();
    // Prüfen, ob die E-Mail-Adresse leer ist
    if (!this.email.trim()) {
      this.errors.set('emailEmpty', 'Die Email-Adresse darf nicht leer sein');
    }

    // Prüfen, ob das Passwort leer ist
    if (!this.password.trim()) {
      this.errors.set('passwordEmpty', 'Das Passwort darf nicht leer sein');
    }

    // Wenn keine Fehler vorhanden sind, mit Anmeldung fortfahren
    if (this.errors.size === 0) {
      await this.authService
        .signInWithEmail(this.email, this.password)
        .then((resp) => {
          if (!resp.data.session) {
            this.errors.set(
              'wrongCredentials',
              'Die Email oder das Passwort sind falsch'
            );
            return;
          }
          this.router.navigate(['/']);
        })
        .catch(() =>
          this.errors.set(
            'unexpected',
            'Ein unerwarteter Fehler ist aufgetreten'
          )
        );
    }
  }
  navToSignup() {
    this.router.navigate(['signup']);
  }
  ngOnInit() {
    // Sicherstellen, dass der Benutzer nicht eingeloggt ist, wenn die Seite geladen wird
    this.authService.session().then((resp) => {
      if (resp.data.session) {
        // Wenn der Benutzer bereits eingeloggt ist, zur Dashboard-Liste navigieren
        this.router.navigate(['dashboard-list']);
      }
    });
  }
}
