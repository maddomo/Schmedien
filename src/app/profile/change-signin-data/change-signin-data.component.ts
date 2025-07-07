// Komponente zum Ändern der Anmeldedaten
import { Component, OnInit } from '@angular/core';
import {
  IonGrid,
  IonRow,
  IonInput,
  IonButton,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-change-signin-data',
  templateUrl: './change-signin-data.component.html',
  styleUrls: ['./change-signin-data.component.scss'],
  imports: [IonButton, IonInput, IonRow, IonGrid],
})
export class ChangeSigninDataComponent implements OnInit {
  email: string = '';
  newEmail: string = '';
  constructor() {}

  ngOnInit() {}
}
