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
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.page.html',
  styleUrls: ['./signin.page.scss'],
  standalone: true,
  imports: [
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
  constructor(private router: Router) {}
  navToSignup() {
    this.router.navigate(['signup']);
  }
  ngOnInit() {}
}
