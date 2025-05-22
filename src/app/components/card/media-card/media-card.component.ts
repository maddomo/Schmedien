import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonIcon,
} from '@ionic/angular/standalone';
import { Card } from '../card.model';
import { Router } from '@angular/router';
import { Input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
@Component({
  selector: 'app-media-card',
  templateUrl: './media-card.component.html',
  styleUrls: ['./media-card.component.scss'],
  standalone: true,
  imports: [
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    CommonModule,
    FormsModule,
    NgOptimizedImage,
    IonIcon,
  ],
})
export class MediaCardComponent {
  @Input() card!: {
    id?: number;
    title: string;
    type: string;
    description: string;
    tag?: string[];
    review?: number;
  };
}
