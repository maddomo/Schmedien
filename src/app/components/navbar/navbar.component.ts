import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import {
  IonButtons,
  IonIcon,
  IonTabs,
  IonTabBar,
  IonTabButton,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  imports: [IonTabButton, IonTabBar, IonTabs, IonIcon, IonButtons],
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
