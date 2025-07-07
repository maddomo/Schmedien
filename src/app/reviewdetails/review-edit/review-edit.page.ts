import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Input } from '@angular/core';
import { ImageService } from 'src/app/supabase/image.service';
import { NgOptimizedImage } from '@angular/common';
import { ModalController } from '@ionic/angular';
import { AlertController } from '@ionic/angular';
import { ReviewQueryService } from 'src/app/supabase/database-queries/review-query.service';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonItem,
  IonList,
  IonLabel,
  IonTextarea,
} from '@ionic/angular/standalone';

type Review = {
  id: string;
  title: string;
  body: string;
  score: number;
  mediumid: string;
  userid: string;
  User?: {
    username: string | null;
  };
  Medium?: {
    title: string;
    picurl: string;
  };
};

@Component({
  selector: 'app-review-edit',
  templateUrl: './review-edit.page.html',
  styleUrls: ['./review-edit.page.scss'],
  standalone: true,
  imports: [
    IonTextarea,
    IonLabel,
    IonList,
    IonItem,
    IonIcon,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    NgOptimizedImage,
  ],
})

/*
 * Seite um die Reviews zu bearbeiten
 */
export class ReviewEditPage implements OnInit {
  @Input() reviewData!: Review;

  paramId: string | null = null;
  review: Review = {
    id: '',
    title: '',
    body: '',
    score: 0,
    mediumid: '',
    userid: '',
    User: {
      username: '',
    },
    Medium: {
      title: '',
      picurl: '',
    },
  };

  constructor(
    private router: Router,
    private location: Location,
    private imageService: ImageService,
    private modalCtrl: ModalController,
    private reviewQueryService: ReviewQueryService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    if (this.reviewData) {
      this.review = JSON.parse(JSON.stringify(this.reviewData)); // Deep Copy
    }
  }

  goBack() {
    this.modalCtrl.dismiss(); // <--- KEIN { data: ... }
  }

  async saveEditedReview(reviewId: string, score: number, body: string) {
    await this.reviewQueryService.editReview(reviewId, score, body);
    this.modalCtrl.dismiss({ updated: true });
  }

  async confirmDelete(reviewId: string) {
    const alert = await this.alertController.create({
      header: 'Rezension löschen',
      message: 'Möchtest du diese Rezension wirklich löschen?',
      buttons: [
        {
          text: 'Abbrechen',
          role: 'cancel',
        },
        {
          text: 'Löschen',
          role: 'destructive',
          handler: () => {
            this.deleteReview(reviewId); // deine Methode zum Löschen
          },
        },
      ],
    });

    await alert.present();
  }
  async deleteReview(reviewId: string) {
    await this.reviewQueryService.deleteReview(reviewId);
    this.goBack();
    this.router.navigate(['/profile-overview']);
  }
}
