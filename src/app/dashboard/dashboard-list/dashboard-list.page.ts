import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
} from '@ionic/angular/standalone';
import { MediaCardComponent } from '../../components/card/media-card/media-card.component';

@Component({
  selector: 'app-dashboard-list',
  templateUrl: './dashboard-list.page.html',
  styleUrls: ['./dashboard-list.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonGrid,
    IonRow,
    IonCol,
    MediaCardComponent,
  ],
})
export class DashboardListPage {
  filteredCardList = [
    {
      id: 1,
      title: 'Beispielkarte',
      type: 'Buch',
      description: 'Eine kurze Beschreibung',
      tag: ['Roman'],
      review: 4,
    },
    {
      id: 2,
      title: 'Beispielkarte',
      type: 'Buch',
      description: 'Eine kurze Beschreibung',
      tag: ['Roman', 'Horror', 'Noice'],
      review: 4,
    },
    {
      id: 3,
      title: 'Beispielkarte',
      type: 'Buch',
      description: 'Eine kurze Beschreibung',
      tag: ['Roman'],
      review: 4,
    },
    {
      id: 4,
      title: 'Beispielkarte',
      type: 'Buch',
      description: 'Eine kurze Beschreibung',
      tag: ['Roman', 'Horror', 'Noice'],
      review: 4,
    },
    {
      id: 5,
      title: 'Beispielkarte',
      type: 'Buch',
      description: 'Eine kurze Beschreibung',
      tag: ['Roman'],
      review: 4,
    },
    {
      id: 6,
      title: 'Beispielkarte',
      type: 'Buch',
      description: 'Eine kurze Beschreibung',
      tag: ['Roman', 'Horror', 'Noice'],
      review: 4,
    },
  ];
}
