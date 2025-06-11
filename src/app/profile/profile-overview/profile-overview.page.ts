import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import {
  IonContent,
  IonButton,
  IonIcon,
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
    private imageService: ImageService
  ) {
    authService
      .session()
      .then((resp) => (this.isSignedin = !!resp.data.session));
  }

  public dummyCards = [
    {
      id: 1,
      title: 'Der Herr der Ringe',
      type: 'Buch',
      description: 'J.R.R. Tolkien',
      tag: ['Fantasy', 'Abenteuer'],
      review: 5,
    },
    {
      id: 2,
      title: '1984',
      type: 'Buch',
      description: 'George Orwell',
      tag: ['Dystopie', 'Roman'],
      review: 4,
    },
    {
      id: 3,
      title: 'Harry Potter und der Stein der Weisen',
      type: 'Buch',
      description: 'J.K. Rowling',
      tag: ['Fantasy', 'Jugendbuch'],
      review: 5,
    },
    {
      id: 4,
      title: 'Die Verwandlung',
      type: 'Buch',
      description: 'Franz Kafka',
      tag: ['Mystery', 'Roman'],
      review: 4,
    },
    {
      id: 5,
      title: 'Sofies Welt',
      type: 'Buch',
      description: 'Jostein Gaarder',
      tag: ['Philosophie', 'Sachbuch'],
      review: 3,
    },
    {
      id: 6,
      title: 'Schuld und Sühne',
      type: 'Buch',
      description: 'Fjodor Dostojewski',
      tag: ['Drama', 'Klassiker'],
      review: 5,
    },
    {
      id: 7,
      title: 'Eine kurze Geschichte der Menschheit',
      type: 'Buch',
      description: 'Yuval Noah Harari',
      tag: ['Geschichte', 'Sachbuch'],
      review: 5,
    },
    {
      id: 8,
      title: 'Der goldene Kompass',
      type: 'Buch',
      description: 'Philip Pullman',
      tag: ['Fantasy', 'Abenteuer'],
      review: 4,
    },
    {
      id: 9,
      title: 'Der Alchimist',
      type: 'Buch',
      description: 'Paulo Coelho',
      tag: ['Roman', 'Philosophie'],
      review: 4,
    },
    {
      id: 10,
      title: 'Der Report der Magd',
      type: 'Buch',
      description: 'Margaret Atwood',
      tag: ['Dystopie', 'Drama'],
      review: 4,
    },
  ];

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

      this.profileImageUrl = await this.imageService.getImageUrl(this.userid);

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
}
