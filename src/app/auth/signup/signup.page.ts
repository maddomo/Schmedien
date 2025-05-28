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
  errors = new Map<string, string>();
  constructor(
    private router: Router,
    private authService: AuthService,
    private databaseService: UserQueryService
  ) {}
  async signUp() {
    this.errors.clear();

    // Check if username is empty
    if (!this.email.trim()) {
      this.errors.set('usernameEmpty', 'Der Nutzername darf nicht leer sein');
    }

    // Check if email is empty
    if (!this.email.trim()) {
      this.errors.set('emailEmpty', 'Die Email-Adresse darf nicht leer sein');
    }

    // Check if email is valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (this.email && !emailRegex.test(this.email)) {
      this.errors.set(
        'emailInvalid',
        'Bitte geben Sie eine gültige Email-Adresse ein'
      );
    }

    // Check if password is empty
    if (!this.password.trim()) {
      this.errors.set('passwordEmpty', 'Das Passwort darf nicht leer sein');
    }

    // Check if password is too short
    if (this.password.length < 8) {
      this.errors.set(
        'passwordTooShort',
        'Das Passwort muss min. 8 Zeichen lang sein'
      );
    }

    // Check if passwords match
    if (this.password !== this.passwordConfirm) {
      this.errors.set(
        'passwordNotMatching',
        'Die Passwörter stimmen nicht überein'
      );
    }

    // If no errors, proceed with sign-up
    if (this.errors.size === 0) {
      await this.authService
        .signUpNewUser(this.email, this.password)
        .then((resp) => {
          // manually enter username, email ... into db
          const user = resp.data.user;
          if (!user || !user.id) {
            this.errors.set(
              'unexpected',
              'Ein unerwarteter Fehler ist aufgetreten'
            );
            return;
          }
          this.databaseService.insertUser(
            user?.id,
            this.username,
            this.firstname,
            this.lastname,
            this.email
          );
          // navigate to home page
          this.router.navigate(['home']);
        })
        .catch(() =>
          this.errors.set(
            'unexpected',
            'Ein unerwarteter Fehler ist aufgetreten'
          )
        );
    }
  }
  navToSignin() {
    this.router.navigate(['signin']);
  }
  ngOnInit() {}
}
