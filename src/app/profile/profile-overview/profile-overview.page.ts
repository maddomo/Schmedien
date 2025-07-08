import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ReviewQueryService } from 'src/app/supabase/database-queries/review-query.service';
import { ReviewCardComponent } from 'src/app/components/card/review-card/review-card.component';
import {
  IonContent,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonToast,
  IonToolbar,
  IonTitle,
  IonRefresher,
  IonRefresherContent,
  IonIcon,
  IonHeader,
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
    IonHeader,
    IonIcon,
    IonTitle,
    IonRefresherContent,
    IonRefresher,
    IonToast,
    IonCol,
    IonRow,
    IonGrid,
    IonButton,
    IonContent,
    CommonModule,
    FormsModule,
    ReviewCardComponent,
    IonToolbar,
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
  private sessionSubscription!: Subscription;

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
      this.sessionSubscription = this.authService.sessionState$.subscribe(
        (isLoggedIn) => {
          this.isSignedin = isLoggedIn;
          if (isLoggedIn) {
            this.loadUserData();
          } else {
            this.clearUserData();
          }
        }
      );
      this.loadUserData();
    } catch (err) {
      console.error('Fehler beim Laden des Benutzers:', err);
    } finally {
      this.isLoading = false;
    }
  }

  ionViewWillEnter() {
    this.loadUserData();
  }
  async loadUserData() {
    const { data } = await this.authService.session();
    this.userid = data?.session?.user?.id || '';
    const imageUrl = await this.imageService.getImageUrl(this.userid);
    this.profileImageUrl = imageUrl
      ? `${imageUrl}?t=${new Date().getTime()}`
      : `https://ui-avatars.com/api/?name=${
          this.userItem.username || 'Profil'
        }`;

    this.loadUser(this.userid);
    this.loadReviews(this.userid);
  }

  saveToCache(key: string, data: any, ttlMs: number) {
    const expiry = Date.now() + ttlMs;
    localStorage.setItem(key, JSON.stringify({ data, expiry }));
  }

  loadFromCache(key: string): any | null {
    const cached = localStorage.getItem(key);
    if (!cached) return null;

    const { data, expiry } = JSON.parse(cached);
    if (Date.now() > expiry) {
      localStorage.removeItem(key);
      return null;
    }
    return data;
  }
  clearUserData() {
    this.userid = '';
    this.userItem = { id: '', email: '' };
    this.profileImageUrl = `https://ui-avatars.com/api/?name=${
      this.userItem.username || 'Profil'
    }`;
    this.cardItems = [];
  }

  logout() {
    this.authService
      .signOut()
      .then(() => {
        this.clearUserData();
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
    const cacheKey = `user_reviews_${userId}`;
    const cachedData = this.loadFromCache(cacheKey);

    if (cachedData) {
      this.cardItems = cachedData;
      return;
    }

    this.reviewQueryService
      .getUserReviews(userId)
      .then((result) => {
        this.cardItems = result;
        this.saveToCache(cacheKey, result, 1000 * 60 * 5); // 5 Minuten Cache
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
  // Funktion zum Aktualisieren der Reviews beim Herunterziehen
  async doRefresh(event: any) {
    const minTime = this.delay(1000);
    const maxTime = new Promise((resolve) => setTimeout(resolve, 5000));

    try {
      localStorage.removeItem(`user_reviews_${this.userid}`); // Cache löschen
      const load = this.loadUserData();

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
}
