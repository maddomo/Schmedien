import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import {
  IonContent,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonToast,
} from '@ionic/angular/standalone';
import { MediaCardComponent } from '../../components/card/media-card/media-card.component';
import { NavbarComponent } from 'src/app/components/navbar/navbar.component';
import { UserProfilQueriesService } from 'src/app/supabase/database-queries/user-profil-queries.service';
import { AuthService } from 'src/app/supabase/auth.service';
import { Subscription } from 'rxjs';
import { ImageService } from 'src/app/supabase/image.service';

interface Review {
  id: number;
  score: number;
}

interface Medium {
  id: number;
  releasedate?: string;
  mediatype?: string;
  title?: string;
  description?: string;
  genre?: string;
  authorid?: number;
  userid: string;
  Review?: Review;
  picurl?: string;
}

interface User {
  id: string;
  createdat?: string;
  email: string;
  username?: string;
  firstname?: string;
  lastname?: string;
  usersettings?: boolean;
  Medium?: Medium[];
}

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
    MediaCardComponent,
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
    private imageService: ImageService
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

  async loadUserData() {
    const { data } = await this.authService.session();
    this.userid = data?.session?.user?.id || '';
    this.userItem = await this.userProfilQuery.getUserWithMedia(this.userid);
    this.profileImageUrl = `${await this.imageService.getImageUrl(
      this.userid
    )}?t=${new Date().getTime()}`;
  }

  clearUserData() {
    this.userid = '';
    this.userItem = { id: '', email: '' };
    this.profileImageUrl = `https://avatar.iran.liara.run/public/boy?username=Ash&t=${new Date().getTime()}`;
  }

  getUserMediaData() {
    return (
      this.userItem.Medium?.map((medium) => ({
        id: medium.id ?? 0,
        title: medium.title ?? '',
        description: medium.description ?? '',
        type: medium.mediatype ?? '',
        img: medium.picurl,
        review: Array.isArray(medium.Review)
          ? medium.Review[0]?.score ?? 0
          : medium.Review?.score ?? 0,
        tag:
          typeof medium.genre === 'string'
            ? medium.genre.split(',').map((t) => t.trim())
            : [],
      })) || []
    );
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
}
