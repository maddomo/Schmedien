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
  IonImg,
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
    IonImg,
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
    // Check if email is empty
    if (!this.email.trim()) {
      this.errors.set('emailEmpty', 'Die Email-Adresse darf nicht leer sein');
    }

    // Check if password is empty
    if (!this.password.trim()) {
      this.errors.set('passwordEmpty', 'Das Passwort darf nicht leer sein');
    }

    // If no errors, proceed with sign-up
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
  navToSignup() {
    this.router.navigate(['signup']);
  }
  ngOnInit() {
    // Ensure the user is not logged in when they reach the sign-in page
    this.authService.session().then((resp) => {
      if (resp.data.session) {
        // If the user is already logged in, redirect them to the home page
        this.router.navigate(['dashboard-list']);
      }
    });
  }
}
