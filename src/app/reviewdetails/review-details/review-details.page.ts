import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ReviewQueryService } from 'src/app/supabase/database-queries/review-query.service';
import { ImageService } from 'src/app/supabase/image.service';
import { MedialistListQuerieService } from 'src/app/supabase/database-queries/medialist-list-query.service';
import { AuthService } from 'src/app/supabase/auth.service';
import { ListPopoverComponent } from 'src/app/components/popover/list-popover';
import { Router } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { ReviewEditPage } from '../review-edit/review-edit.page';
import { ModalController } from '@ionic/angular';
import { AlertController } from '@ionic/angular';
import { Share } from '@capacitor/share';
import { ReviewCardComponent } from 'src/app/components/card/review-card/review-card.component';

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
  PopoverController,
  ToastController,
  IonToast,
  IonRefresher,
  IonRefresherContent,
  IonModal,
  IonCol,
  IonGrid,
  IonRow,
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
    IonToast,
    IonRefresherContent,
    IonRefresher,
    IonRow,
    IonGrid,
    IonCol,
    IonModal,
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
    ReviewCardComponent,
  ],
  providers: [ModalController],
})

/*
 * Seite um die geschriebenen Reviews eines Users anzuzeigen
 */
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
  isModalOpen = false;

  cardItems: any[] = [];

  listOfReviews: any[] = [];
  userLists: any[] = [];
  userid: string = '';
  isUserSession: boolean = false;

  profileImageUrl: string =
    'https://avatar.iran.liara.run/public/boy?username=Ash';

  editIsOpen = false;

  toastMessage = '';
  isToastOpen = false;

  constructor(
    private route: ActivatedRoute,
    private reviewQueryService: ReviewQueryService,
    private router: Router,
    private location: Location,
    private imageService: ImageService,
    private mediaListQueryService: MedialistListQuerieService,
    private authService: AuthService,
    private popoverController: PopoverController,
    private toastCtrl: ToastController,
    private modalController: ModalController,
    private alertController: AlertController
  ) {}

  async ngOnInit() {
    this.paramId = this.route.snapshot.paramMap.get('id');
    if (this.paramId) {
      await this.loadReview();
    }
    const userObj = await this.authService.getUser();
    this.userid = userObj?.id || '';
    this.isUserSession = this.review.userid === this.userid ? true : false;
  }

  async loadReview() {
    if (!!this.paramId) {
      try {
        this.review = await this.reviewQueryService.getReview(this.paramId);
        this.profileImageUrl = await this.imageService.getImageUrl(
          this.review.userid
        );
        this.listOfReviews = await this.reviewQueryService.getUserReviews(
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

        selectedList.name
      );
    }
  }

  async addMediumToList(listid: string, name: string) {
    await this.mediaListQueryService
      .addMediumToList(listid, this.review.mediumid)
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
  async doRefresh(event: any) {
    const minTime = this.delay(1000);
    const maxTime = new Promise((resolve) => setTimeout(resolve, 5000));

    try {
      const load = this.loadReview();

      await Promise.race([Promise.all([load, minTime]), maxTime]);
    } catch (error) {
      console.error('Fehler beim Aktualisieren der Reviews:', error);
    } finally {
      event.target.complete();
    }
  }
  delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async edit(review: any) {
    if (this.isUserSession) {
      this.editIsOpen = true;
      const modal = await this.modalController.create({
        component: ReviewEditPage,
        componentProps: {
          reviewData: this.review, // Übergib die Daten an das Modal
        },
      });
      await modal.present();

      const { data: editedReview } = await modal.onWillDismiss();
      if (editedReview?.updated) {
        await this.loadReview(); // Daten neu laden
      }
    }
  }

  async confirmDelete(reviewId: string) {
    if (this.isUserSession) {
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
  }

  async deleteReview(reviewId: string) {
    await this.reviewQueryService.deleteReview(reviewId);
    await this.loadReview(); // <-- neu laden
    this.goBack();
  }

  shareReview() {
    Share.canShare().then((canShare) => {
      if (canShare.value) {
        Share.share({
          title: this.review.title,
          text:
            'Titel: ' +
            this.review.title +
            '\nBewertung: ' +
            this.review.score +
            ' von 5 Sterne \nMeine Meinung dazu: ' +
            this.review.body,

          dialogTitle: 'Rezension teilen',
        })
          .then((m) => console.log('ok', m))
          .catch((e) => console.log(3));
      } else {
        this.toastMessage = 'Teilen auf diesem Gerät ist nicht möglich';
        this.isToastOpen = true;
      }
    });
  }
  setOpen(setBol: boolean) {
    this.isToastOpen = setBol;
  }
  async viewReview(id: string) {
    const modal = await this.modalController.getTop();
    if (modal) {
      await modal.dismiss();
    }
    this.isModalOpen = false;
    this.router.navigate(['review-details', { id: id }]);
  }
  openModal() {
    this.isModalOpen = true;
  }
  handleModalDismiss(event: any) {
    this.isModalOpen = false;
  }
}
