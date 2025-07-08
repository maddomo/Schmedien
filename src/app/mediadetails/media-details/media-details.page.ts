// Diese Seite zeigt Details zu einem Medium, ermöglicht das Schreiben von Rezensionen, das Anzeigen vorhandener Bewertungen und das Hinzufügen zur eigenen Liste.
import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgOptimizedImage } from '@angular/common';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MediaQueryService } from 'src/app/supabase/database-queries/media-query.service';
import { MedialistListQuerieService } from 'src/app/supabase/database-queries/medialist-list-query.service';
import { AuthService } from 'src/app/supabase/auth.service';
import { ReviewQueryService } from 'src/app/supabase/database-queries/review-query.service';
import { ReviewCardComponent } from 'src/app/components/card/review-card/review-card.component';
import { ListPopoverComponent } from 'src/app/components/popover/list-popover';

import { Platform } from '@ionic/angular';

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
  PopoverController,
  ToastController,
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

  userLists: any[] = [];
  userid: string = '';
  mediaReviews: any[] = [];
  averageRating: number | null = null;
  isAndriod: boolean = true;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private mediaQueryService: MediaQueryService,
    private reviewQueryService: ReviewQueryService,
    private location: Location,
    private mediaListQueryService: MedialistListQuerieService,
    private authService: AuthService,
    private popoverController: PopoverController,
    private toastCtrl: ToastController,
    private platform: Platform
  ) {}
  // ID des Mediums aus der URL abrufen und die Medien- und Bewertungsdaten laden
  async ngOnInit() {
    this.paramId = this.route.snapshot.paramMap.get('id');
    if (this.paramId) {
      await this.loadMedia();
    }

    const userObj = await this.authService.getUser();
    this.userid = userObj?.id || '';

    this.loadReviews();
    if (this.platform.is('android')) {
      this.isAndriod = true;
    } else {
      this.isAndriod = false;
    }
  }

  async ionViewWillEnter() {
    if (!!this.paramId) {
      await this.getAverageRating();
    }
  }
  // Weiterleitung zur Seite zum Schreiben einer Rezension
  // Dabei werden die Medieninformationen als Query-Parameter übergeben
  writeReview() {
    this.router.navigate(['/upload-step2'], {
      queryParams: {
        title: this.media.title,
        author: this.media.Author?.firstname || '',
        typestep: this.media.mediatype,
        year: this.media.releasedate,
        tags: this.media.genre,
        description: this.media.description,
        image: this.media.picurl,
      },
    });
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

  async openListPopover(ev: Event) {
    //Listen holen
    await this.mediaListQueryService
      .getUserLists(this.userid)
      .then((results) => {
        this.userLists = results;
        console.log(this.userLists);
      })
      .catch((error) => {
        console.log(error);
      });

    const popover = await this.popoverController.create({
      component: ListPopoverComponent,
      event: ev,
      componentProps: {
        lists: this.userLists,
      },
    });

    await popover.present();

    const { data: selectedList } = await popover.onDidDismiss();

    if (selectedList) {
      this.addMediumToList(
        selectedList.id,
        this.paramId || '',
        selectedList.name
      );
    }
  }
  // Funktion zum Hinzufügen eines Mediums zu einer Liste
  async addMediumToList(listid: string, mediaid: string, name: string) {
    await this.mediaListQueryService
      .addMediumToList(listid, mediaid)
      .then(async () => {
        const toast = await this.toastCtrl.create({
          message: `Das Medium wurde erfolgreich zur Liste ${name} hinzugefügt`,
          duration: 2000,
          color: 'primary',
          position: 'bottom',
        });
        await toast.present();
        this.router.navigate([
          'media-list-details',
          { id: listid, name: name },
        ]);
      })
      .catch(async (error) => {
        console.log(error);
        const toast = await this.toastCtrl.create({
          message: `Das Medium konnte nicht zur Liste ${name} hinzugefügt werden`,
          duration: 2000,
          color: 'danger',
          position: 'bottom',
        });
        await toast.present();
      });
  }
  // Funktion zum Abrufen der durchschnittlichen Bewertung des Mediums
  async getAverageRating() {
    if (!!this.paramId) {
      await this.reviewQueryService
        .getMediumScores(this.paramId)
        .then((result) => {
          this.averageRating = result;
        });
    }
  }
}
