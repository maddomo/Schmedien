import { Component } from '@angular/core';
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
export class LandingpagePagexs {
  observer!: IntersectionObserver;

  constructor(public router: Router) {}

  isActive(path: string): boolean {
    return this.router.url.startsWith(path);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  /*

    ngOnInit() {
    this.observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log('Element sichtbar:', entry.target);
          observer.unobserve(entry.target); // Nur einmal ausführen
        }
      });
    });
  }

  ngAfterViewInit() {
    const dash = document.getElementById('dash');
    if (dash) {
      this.observer.observe(dash);
    }
  }
  */
}
