// Diese Seite ermöglicht die Registrierung mit Validierung.
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonGrid,
  IonInput,
  IonRow,
  IonButton,
  IonInputPasswordToggle,
  IonText,
  IonToast,
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/supabase/auth.service';
import { UserQueryService } from 'src/app/supabase/database-queries/user-query.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [
    IonToast,
    IonText,
    IonButton,
    IonRow,
    IonInput,
    IonGrid,
    IonContent,
    CommonModule,
    FormsModule,
    IonInputPasswordToggle,
  ],
})
export class SignupPage implements OnInit {
  username: string = '';
  firstname: string = '';
  lastname: string = '';
  email: string = '';
  password: string = '';
  passwordConfirm: string = '';
  isToastOpen: boolean = false;
  toastMessage: string = '';
  errors = new Map<string, string>();
  constructor(
    private router: Router,
    private authService: AuthService,
    private databaseService: UserQueryService
  ) {}
  async signUp() {
    this.errors.clear();

    // Prüfen, ob der Nutzername leer ist
    if (!this.email.trim()) {
      this.errors.set('usernameEmpty', 'Der Nutzername darf nicht leer sein');
    }

    // Prüen, ob die E-Mail-Adresse leer ist
    if (!this.email.trim()) {
      this.errors.set('emailEmpty', 'Die Email-Adresse darf nicht leer sein');
    }

    // Prüfen, ob die E-Mail-Adresse gültig ist
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (this.email && !emailRegex.test(this.email)) {
      this.errors.set(
        'emailInvalid',
        'Bitte geben Sie eine gültige Email-Adresse ein'
      );
    }

    // Prüfen, ob das Passwort leer ist
    if (!this.password.trim()) {
      this.errors.set('passwordEmpty', 'Das Passwort darf nicht leer sein');
    }

    // Prüfen, ob das Passwort mindestens 8 Zeichen lang ist
    if (this.password.length < 8) {
      this.errors.set(
        'passwordTooShort',
        'Das Passwort muss min. 8 Zeichen lang sein'
      );
    }

    // Prüfen, ob die Passwörter übereinstimmen
    if (this.password !== this.passwordConfirm) {
      this.errors.set(
        'passwordNotMatching',
        'Die Passwörter stimmen nicht überein'
      );
    }

    // Wenn keine Fehler vorhanden sind, mit der Registrierung fortfahren
    if (this.errors.size === 0) {
      await this.authService
        .signUpNewUser(this.email, this.password, {
          data: {
            username: this.username,
            firstname: this.firstname,
            lastname: this.lastname,
          },
        })
        .then((resp) => {
          const user = resp.data.user;
          if (!user || !user.id) {
            this.toastMessage =
              'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.';
            this.isToastOpen = true;
            return;
          }
          this.toastMessage =
            'Registrierung erfolgreich, bitte bestätigen Sie Ihre Email-Adresse.';
          this.isToastOpen = true;
          setTimeout(() => {
            this.router.navigate(['signin']);
          }, 8000);
        })
        .catch(() => {
          this.toastMessage =
            'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.';
          this.isToastOpen = true;
        });
    }
  }
  navToSignin() {
    this.router.navigate(['signin']);
  }
  setOpen(open: boolean) {
    this.isToastOpen = open;
  }
  ngOnInit() {}
}
