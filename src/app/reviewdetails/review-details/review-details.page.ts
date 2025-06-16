import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ReviewQueryService } from 'src/app/supabase/database-queries/review-query.service';
import { ImageService } from 'src/app/supabase/image.service';
import { Router } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonAvatar,
  IonButton,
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
  selector: 'app-review-details',
  templateUrl: './review-details.page.html',
  styleUrls: ['./review-details.page.scss'],
  standalone: true,
  imports: [
    IonButton,
    IonAvatar,
    IonIcon,
    IonLabel,
    IonItem,
    IonList,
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
export class ReviewDetailsPage implements OnInit {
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

  profileImageUrl: string =
    'https://avatar.iran.liara.run/public/boy?username=Ash';

  constructor(
    private route: ActivatedRoute,
    private reviewQueryService: ReviewQueryService,
    private router: Router,
    private location: Location,
    private imageService: ImageService
  ) {}

  async ngOnInit() {
    this.paramId = this.route.snapshot.paramMap.get('id');
    if (this.paramId) {
      await this.loadReview();
    }
  }

  async loadReview() {
    if (!!this.paramId) {
      try {
        this.review = await this.reviewQueryService.getReview(this.paramId);
        this.profileImageUrl = await this.imageService.getImageUrl(
          this.review.userid
        );
      } catch (error) {
        console.log('error while loading Review');
      }
    } else {
      console.log('no id received');
    }
  }

  viewMedia(id: string) {
    this.router.navigate(['media-details', { id: id }]);
  }

  goBack() {
    this.location.back();
  }
}
