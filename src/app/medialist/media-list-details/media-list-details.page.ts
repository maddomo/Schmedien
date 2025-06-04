import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-media-list-details',
  templateUrl: './media-list-details.page.html',
  styleUrls: ['./media-list-details.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class MediaListDetailsPage implements OnInit {
  constructor(private route: ActivatedRoute) {
    const listId = route.snapshot.paramMap.get('id');
    console.log(listId);
  }

  ngOnInit() {}
}
