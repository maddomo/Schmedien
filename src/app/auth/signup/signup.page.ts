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
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [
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
  constructor(private router: Router) {}
  navToSignin() {
    this.router.navigate(['signin']);
  }

  ngOnInit() {}
}
