import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
} from '@ionic/angular/standalone';
import { MediaCardComponent } from '../../components/card/media-card/media-card.component';
import { NavbarComponent } from 'src/app/components/navbar/navbar.component';
import { UserProfilQueriesService } from 'src/app/supabase/database-queries/user-profil-queries.service';
import { AuthService } from 'src/app/supabase/auth.service';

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
    IonCol,
    IonRow,
    IonGrid,
    IonIcon,
    IonButton,
    IonContent,
    CommonModule,
    FormsModule,
    MediaCardComponent,
    NavbarComponent,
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
  constructor(
    private router: Router,
    private userProfilQuery: UserProfilQueriesService,
    private authService: AuthService
  ) {}

  editProfile() {
    this.router.navigate(['usersettings']);
  }

  async ngOnInit() {
    try {
      const { data, error } = await this.authService.session();
      if (error) throw error;
      this.userid = data?.session?.user?.id || '';

      this.userItem = await this.userProfilQuery.getUserWithMedia(
        this.userid // change it to userid if session is availabes
      );

      //this.userItem = await this.userProfilQuery.test();
      console.log('Benutzerdaten erfolgreich geladen:', this.userItem);
    } catch (err) {
      console.error('Fehler beim Laden des Benutzers:', err);
    } finally {
      this.isLoading = false;
    }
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
}
