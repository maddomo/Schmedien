import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import {
  IonToolbar,
  IonFooter,
  IonButtons,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  imports: [IonIcon, IonButton, IonButtons, IonFooter, IonToolbar],
})
export class NavbarComponent implements OnInit {
  constructor(public router: Router) {}

  isActive(path: string): boolean {
    return this.router.url.startsWith(path);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  ngOnInit() {}
}
