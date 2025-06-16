import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ReviewQueryService } from 'src/app/supabase/database-queries/review-query.service';
import { ReviewCardComponent } from 'src/app/components/card/review-card/review-card.component';
import {
  IonContent,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonToast,
} from '@ionic/angular/standalone';
import { UserProfilQueriesService } from 'src/app/supabase/database-queries/user-profil-queries.service';
import { AuthService } from 'src/app/supabase/auth.service';
import { Subscription } from 'rxjs';
import { ImageService } from 'src/app/supabase/image.service';

type User = {
  id: string;
  createdat?: string;
  email: string;
  username?: string;
  firstname?: string;
  lastname?: string;
  usersettings?: boolean;
};

@Component({
  selector: 'app-profile-overview',
  templateUrl: './profile-overview.page.html',
  styleUrls: ['./profile-overview.page.scss'],
  standalone: true,
  imports: [
    IonToast,
    IonCol,
    IonRow,
    IonGrid,
    IonButton,
    IonContent,
    CommonModule,
    FormsModule,
    ReviewCardComponent,
  ],
})
export class ProfileOverviewPage implements OnInit {
  userid = '';
  userItem: User = {
    id: '',
    email: '',
  };
  cardItems: any[] = [];
  isLoading = true;
  isToastOpen = false;
  toastMessage = '';
  isSignedin: boolean = false;
  profileImageUrl: string =
    'https://avatar.iran.liara.run/public/boy?username=Ash';
  private routerSubscription: Subscription | undefined;

  constructor(
    private router: Router,
    private authService: AuthService,
    private userProfilQuery: UserProfilQueriesService,
    private imageService: ImageService,
    private reviewQueryService: ReviewQueryService
  ) {
    authService
      .session()
      .then((resp) => (this.isSignedin = !!resp.data.session));
  }

  editProfile() {
    this.router.navigate(['usersettings']);
  }

  async ngOnInit() {
    try {
      const { data, error } = await this.authService.session();
      if (error) throw error;
      this.userid = data?.session?.user?.id || '';
      this.loadUser(this.userid);

      this.profileImageUrl = await this.imageService.getImageUrl(this.userid);
      this.loadReviews(this.userid);

      //this.userItem = await this.userProfilQuery.test();
      //console.log('Benutzerdaten erfolgreich geladen:', this.userItem);
    } catch (err) {
      console.error('Fehler beim Laden des Benutzers:', err);
    } finally {
      this.isLoading = false;
    }
  }
  logout() {
    this.authService
      .signOut()
      .then(() => {
        this.toastMessage = 'Erfolgreich ausgeloggt!';
        this.isToastOpen = true;
        this.isSignedin = false;
      })
      .catch(() => {
        this.toastMessage = 'Fehler beim Ausloggen';
        this.isToastOpen = true;
      });
  }
  signin() {
    this.router.navigate(['signin']);
  }

  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }

  loadReviews(userId: string) {
    this.reviewQueryService
      .getUserReviews(userId)
      .then((result) => {
        this.cardItems = result;
      })
      .catch((error) => {
        console.log(error);
      });
  }

  loadUser(userId: string) {
    this.userProfilQuery
      .getUser(userId)
      .then((result) => {
        this.userItem = result;
      })
      .catch((error) => {
        console.log(error);
      });
  }

  viewReview(id: string) {
    this.router.navigate(['review-details', { id: id }]);
  }
}
