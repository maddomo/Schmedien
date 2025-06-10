import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
} from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-media-list-details',
  templateUrl: './media-list-details.page.html',
  styleUrls: ['./media-list-details.page.scss'],
  standalone: true,
  imports: [
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class MediaListDetailsPage implements OnInit {
  listName: string;
  listId: string | null;
  constructor(private route: ActivatedRoute) {
    this.listId = '';
    this.listName = '';
  }

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.listName = params['name'];
    });

    this.listId = this.route.snapshot.paramMap.get('id');
  }
}
