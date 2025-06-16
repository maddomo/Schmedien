import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgOptimizedImage } from '@angular/common';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MediaQueryService } from 'src/app/supabase/database-queries/media-query.service';
import { ReviewQueryService } from 'src/app/supabase/database-queries/review-query.service';
import { ReviewCardComponent } from 'src/app/components/card/review-card/review-card.component';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonList,
  IonButtons,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
} from '@ionic/angular/standalone';

interface Medium {
  id: string;
  releasedate: string;
  mediatype: string;
  title: string;
  description: string;
  genre: string;
  authorid: number;
  userid: string;
  picurl?: string;
  Author?: {
    firstname: string;
  };
}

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
    ReviewCardComponent,
    NgOptimizedImage,
  ],
})
export class MediaDetailsPage implements OnInit {
  paramId: string | null = null;
  media: Medium = {
    id: '',
    releasedate: '',
    mediatype: '',
    title: '',
    description: '',
    genre: '',
    authorid: 0,
    userid: '',
    picurl: '',
    Author: {
      firstname: '',
    },
  };

  mediaReviews: any[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private mediaQueryService: MediaQueryService,
    private reviewQueryService: ReviewQueryService,
    private location: Location
  ) {}

  async ngOnInit() {
    this.paramId = this.route.snapshot.paramMap.get('id');
    if (this.paramId) {
      await this.loadMedia();
    }

    this.loadReviews();
  }

  writeReview() {
    this.router.navigate(['upload-step1', { media: this.media }]);
  }

  loadMedia() {
    if (!!this.paramId) {
      this.mediaQueryService
        .getMedia(this.paramId)
        .then((result) => {
          this.media = result;
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      console.log('no id received');
    }
  }

  loadReviews() {
    if (!!this.paramId) {
      this.reviewQueryService
        .getReviewforMedium(this.paramId)
        .then((result) => {
          this.mediaReviews = result;
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      console.log('no id received');
    }
  }

  viewReview(id: string) {
    this.router.navigate(['review-details', { id: id }]);
  }

  goBack() {
    this.location.back();
  }
}
