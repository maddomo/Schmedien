import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MediaCardComponent } from '../../components/card/media-card/media-card.component';
import { NavbarComponent } from 'src/app/components/navbar/navbar.component';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonList,
  IonButtons,
  IonBackButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-media-details',
  templateUrl: './media-details.page.html',
  styleUrls: ['./media-details.page.scss'],
  standalone: true,
  imports: [
    IonButton,
    IonCol,
    IonRow,
    IonGrid,
    IonIcon,
    IonBackButton,
    IonButtons,
    IonList,
    IonLabel,
    IonItem,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    MediaCardComponent,
    NavbarComponent,
  ],
})
export class MediaDetailsPage implements OnInit {
  constructor(private router: Router) {}

  public mediaReviews = [
    {
      id: 1,
      title: 'Der Herr der Ringe',
      type: 'Buch',
      description: 'J.R.R. Tolkien',
      tag: ['Fantasy', 'Abenteuer'],
      review: 5,
    },
    {
      id: 2,
      title: '1984',
      type: 'Buch',
      description: 'George Orwell',
      tag: ['Dystopie', 'Roman'],
      review: 4,
    },
    {
      id: 3,
      title: 'Harry Potter und der Stein der Weisen',
      type: 'Buch',
      description: 'J.K. Rowling',
      tag: ['Fantasy', 'Jugendbuch'],
      review: 5,
    },
    {
      id: 4,
      title: 'Die Verwandlung',
      type: 'Buch',
      description: 'Franz Kafka',
      tag: ['Mystery', 'Roman'],
      review: 4,
    },
    {
      id: 5,
      title: 'Sofies Welt',
      type: 'Buch',
      description: 'Jostein Gaarder',
      tag: ['Philosophie', 'Sachbuch'],
      review: 3,
    },
    {
      id: 6,
      title: 'Schuld und Sühne',
      type: 'Buch',
      description: 'Fjodor Dostojewski',
      tag: ['Drama', 'Klassiker'],
      review: 5,
    },
    {
      id: 7,
      title: 'Eine kurze Geschichte der Menschheit',
      type: 'Buch',
      description: 'Yuval Noah Harari',
      tag: ['Geschichte', 'Sachbuch'],
      review: 5,
    },
    {
      id: 8,
      title: 'Der goldene Kompass',
      type: 'Buch',
      description: 'Philip Pullman',
      tag: ['Fantasy', 'Abenteuer'],
      review: 4,
    },
    {
      id: 9,
      title: 'Der Alchimist',
      type: 'Buch',
      description: 'Paulo Coelho',
      tag: ['Roman', 'Philosophie'],
      review: 4,
    },
    {
      id: 10,
      title: 'Der Report der Magd',
      type: 'Buch',
      description: 'Margaret Atwood',
      tag: ['Dystopie', 'Drama'],
      review: 4,
    },
  ];

  writeReview() {
    console.log('not implemented yet');
  }

  ngOnInit() {}
}
