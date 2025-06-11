import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
  IonToast,
} from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { Share } from '@capacitor/share';

@Component({
  selector: 'app-media-list-details',
  templateUrl: './media-list-details.page.html',
  styleUrls: ['./media-list-details.page.scss'],
  standalone: true,
  imports: [
    IonToast,
    IonIcon,
    IonButton,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class MediaListDetailsPage implements OnInit {
  listId = this.route.snapshot.paramMap.get('id');
  ListName = 'dummy List Name';
  toastMessage = '';
  isToastOpen = false;
  constructor(private route: ActivatedRoute) {}

  shareList() {
    Share.canShare().then((canShare) => {
      if (canShare.value) {
        Share.share({
          title: this.ListName,
          text: `Schau dir diese Liste an: http:/localhost:8100/media-list-details;id=${this.listId}`,
          dialogTitle: 'Liste teilen',
        })
          .then((v) => console.log('ok: ', v))
          .catch((err) => console.log(err));
      } else {
        this.toastMessage = 'Teilen auf diesem Gerät ist nicht möglich';
        this.isToastOpen = true;
      }
    });
  }
  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }
  ngOnInit() {}
}
