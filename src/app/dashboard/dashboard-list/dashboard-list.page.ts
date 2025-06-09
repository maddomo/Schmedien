import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonSearchbar,
  IonButton,
  IonIcon,
  IonText,
  IonToast,
} from '@ionic/angular/standalone';
import { MediaCardComponent } from '../../components/card/media-card/media-card.component';
//import { Card } from 'src/app/components/card/card.model';
import { TagsPickerPage } from '../filtertags/tags-picker/tags-picker.page';
import { ModalController } from '@ionic/angular';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/supabase/auth.service';
@Component({
  selector: 'app-dashboard-list',
  templateUrl: './dashboard-list.page.html',
  styleUrls: ['./dashboard-list.page.scss'],
  standalone: true,
  imports: [
    IonToast,
    IonText,
    IonIcon,
    IonButton,
    IonContent,
    IonHeader,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonGrid,
    IonRow,
    IonCol,
    MediaCardComponent,
    IonSearchbar,
    TagsPickerPage,
    NavbarComponent,
  ],
  providers: [ModalController],
})
export class DashboardListPage {
  searchVisible = false;
  isToastOpen = false;
  toastMessage = '';
  #searchbar: IonSearchbar | undefined;
  @ViewChild('searchbar', { static: false }) searchbar!:
    | IonSearchbar
    | undefined;

  private CardList = [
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

  constructor(
    private modalController: ModalController,
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {}
  filteredCardList = this.CardList;
  tagsList: String[] = [];

  async selectTags() {
    const modal = await this.modalController.create({
      component: TagsPickerPage,
      cssClass: 'small-modal', // CSS-Klasse definieren
    });
    await modal.present();

    const { data: selectedTags } = await modal.onWillDismiss();

    if (selectedTags && selectedTags.length > 0) {
      this.filteredCardList = this.CardList.filter((card) =>
        card.tag.some((t) => selectedTags.includes(t))
      );
      this.tagsList = selectedTags;
    } else {
      this.filteredCardList = this.CardList;
      this.tagsList = [];
    }

    console.log('Gefilterte Tags:', selectedTags);
  }

  toggleSearchbar() {
    this.searchVisible = !this.searchVisible;
    setTimeout(() => {
      this.searchbar?.setFocus();
    }, 100);
  }

  doSearch(event: any) {
    const query = event.target.value?.toLowerCase() || '';
    if (query === undefined || query === null) {
      this.filteredCardList = this.CardList;
    }

    if (query === '') {
      this.filteredCardList = this.CardList;
    }
    this.filteredCardList = this.CardList.filter(
      (fc) =>
        fc.title.toLowerCase().includes(query) ||
        fc.description.toLocaleLowerCase().includes(query)
    );
  }

  cancelSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredCardList = this.CardList;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
  }

  resetSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredCardList = this.CardList;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
    this.tagsList = [];
  }

  removeTags(tag: String) {
    this.tagsList = this.tagsList.filter((t) => t !== tag);
    if (this.tagsList.length === 0) this.filteredCardList = this.CardList;
    else {
      this.filteredCardList = this.CardList.filter((card) =>
        card.tag.some((t) => this.tagsList.includes(t))
      );
    }
  }
  ngOnInit() {
    // Extract query parameters from the URL fragment
    const fragment = this.route.snapshot.fragment;

    const accessToken = fragment
      ?.split('&')
      .find((param) => param.startsWith('access_token'))
      ?.split('=')[1];
    const refreshToken = fragment
      ?.split('&')
      .find((param) => param.startsWith('refresh_token'))
      ?.split('=')[1];

    const error = fragment
      ?.split('&')
      .find((param) => param.startsWith('error'))
      ?.split('=')[1];
    const errorDescription = fragment
      ?.split('&')
      .find((param) => param.startsWith('error_description'))
      ?.split('=')[1];

    const message = fragment
      ?.split('&')
      .find((param) => param.startsWith('message'))
      ?.split('=')[1];

    if (accessToken && refreshToken && message) {
      // Use the tokens to create a proper session
      this.authService
        .setSession(accessToken, refreshToken)
        .then(() => {
          this.toastMessage =
            'Erfolgreich verifiziert oder E-Mail-Adresse geändert! Sie sind nun eingeloggt.';
          this.isToastOpen = true;
        })
        .catch(() => {
          this.toastMessage = 'Ein Fehler beim Verifizieren ist aufgetreten.';
          this.isToastOpen = true;
        });
    } else if (error && errorDescription) {
      // Display errors to the user
      const decodedErrorDescription = decodeURIComponent(
        errorDescription
      ).replace(/\+/g, ' ');
      this.toastMessage = `Ein Fehler ist aufgetreten: ${error}. Beschreibung: ${decodedErrorDescription}`;
      this.isToastOpen = true;
    }
    if (message) {
      // Display message to the user
      const decodedMessage = decodeURIComponent(message).replace(/\+/g, ' ');
      this.toastMessage = decodedMessage;
      this.isToastOpen = true;
    }
    // Clear the fragment from the URL
    this.router.navigate([], {
      fragment: undefined,
      replaceUrl: true,
    });
  }
  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }
}
