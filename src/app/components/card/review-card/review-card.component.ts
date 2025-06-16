import { Component } from '@angular/core';
import {
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonCardTitle,
  IonIcon,
} from '@ionic/angular/standalone';
import { Input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-review-card',
  templateUrl: './review-card.component.html',
  styleUrls: ['./review-card.component.scss'],
  standalone: true,
  imports: [
    IonIcon,
    IonCardTitle,
    IonCardContent,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    NgOptimizedImage,
    IonIcon,
  ],
})
export class ReviewCardComponent {
  @Input() card!: {
    id: string;
    title: string;
    body: string;
    score: number;
    mediumid: string;
    userid: string;
    User: { username: string };
    Medium: {
      mediatype: string;
      title: string;
      genre: string;
      picurl?: string;
    };
  };
}
