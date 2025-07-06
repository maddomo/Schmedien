import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReviewQueryService } from 'src/app/supabase/database-queries/review-query.service';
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
  IonToast,
  IonTitle,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular/standalone';
import { ReviewCardComponent } from 'src/app/components/card/review-card/review-card.component';
import { TagsPickerPage } from '../filtertags/tags-picker/tags-picker.page';
import { ModalController } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/supabase/auth.service';
@Component({
  selector: 'app-dashboard-list',
  templateUrl: './dashboard-list.page.html',
  styleUrls: ['./dashboard-list.page.scss'],
  standalone: true,
  imports: [
    IonRefresherContent,
    IonRefresher,
    IonTitle,
    IonToast,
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
    ReviewCardComponent,
    IonSearchbar,
  ],
  providers: [ModalController],
})
export class DashboardListPage implements OnInit {
  searchVisible = false;
  isToastOpen = false;
  toastMessage = '';
  #searchbar: IonSearchbar | undefined;
  @ViewChild('searchbar', { static: false }) searchbar!:
    | IonSearchbar
    | undefined;

  CardList: any[] = [];

  constructor(
    private modalController: ModalController,
    private router: Router,
    private reviewQueryService: ReviewQueryService,
    private authService: AuthService,
    private route: ActivatedRoute
  ) {}

  async ngOnInit() {
    await this.loadReviews();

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

  async ionViewWillEnter() {
    await this.loadReviews();
  }

  filteredCardList = this.CardList;
  tagsList: string[] = [];
  typesList: string[] = [];
  tagsFilteredCardList = this.CardList;

  async selectTags() {
    const modal = await this.modalController.create({
      component: TagsPickerPage,
      cssClass: 'small-modal', // CSS-Klasse definieren
    });
    await modal.present();

    const { data } = await modal.onWillDismiss();

    if (data) {
      const selectedTags: string[] = data.tags || [];
      const selectedTypes: string[] = data.types || [];

      if (selectedTags && selectedTags.length > 0) {
        this.tagsFilteredCardList = this.CardList.filter((card) =>
          card.Medium?.genre
            .split(',')
            .some((t: string) => selectedTags.includes(t.trim()))
        );
        this.filteredCardList = this.tagsFilteredCardList;
        this.tagsList = selectedTags;
        this.typesList = selectedTypes;

        this.filteredCardList = this.tagsFilteredCardList.filter((card) => {
          const cardType = card.Medium?.mediatype;
          const cardGenres = (card.Medium?.genre || '')
            .split(',')
            .map((g: string) => g.trim());

          const matchesType =
            selectedTypes.length === 0 || selectedTypes.includes(cardType);
          const matchesTag =
            selectedTags.length === 0 ||
            cardGenres.some((tag: string) => selectedTags.includes(tag));

          return matchesType && matchesTag;
        });
      } else {
        this.filteredCardList = this.CardList;
        this.tagsList = [];
        this.typesList = [];
      }
    }
  }

  removeTags(tag: string) {
    this.tagsList = this.tagsList.filter((t) => t !== tag);

    const selectedTags = this.tagsList;
    const selectedTypes = this.typesList;

    if (this.tagsList.length === 0 && this.typesList.length === 0) {
      this.filteredCardList = this.CardList;
      this.tagsFilteredCardList = this.CardList;
    } else {
      this.tagsFilteredCardList = this.CardList.filter((card) => {
        const cardGenres: string[] = (card.Medium?.genre || '')
          .split(',')
          .map((t: string) => t.trim());

        const matchesTag =
          selectedTags.length === 0 ||
          cardGenres.some((g: string) => selectedTags.includes(g));

        const matchesType =
          selectedTypes.length === 0 ||
          selectedTypes.includes(card.Medium?.mediatype);

        return matchesTag && matchesType;
      });
      this.filteredCardList = this.tagsFilteredCardList;
    }
    this.searchVisible = false;
  }

  removeType(type: string) {
    this.typesList = this.typesList.filter((t) => t !== type);

    const selectedTags = this.tagsList;
    const selectedTypes = this.typesList;

    if (this.tagsList.length === 0 && this.typesList.length === 0) {
      this.filteredCardList = this.CardList;
      this.tagsFilteredCardList = this.CardList;
    } else {
      this.tagsFilteredCardList = this.CardList.filter((card) => {
        const cardGenres: string[] = (card.Medium?.genre || '')
          .split(',')
          .map((t: string) => t.trim());

        const matchesTag =
          selectedTags.length === 0 ||
          cardGenres.some((g: string) => selectedTags.includes(g));

        const matchesType =
          selectedTypes.length === 0 ||
          selectedTypes.includes(card.Medium?.mediatype);

        return matchesTag && matchesType;
      });
      this.filteredCardList = this.tagsFilteredCardList;
    }
    this.searchVisible = false;
  }

  async doRefresh(event: any) {
    const minTime = this.delay(1000);
    const maxTime = new Promise((resolve) => setTimeout(resolve, 5000));

    try {
      const load = this.loadReviews();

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
  toggleSearchbar() {
    this.searchVisible = !this.searchVisible;
    setTimeout(() => {
      this.searchbar?.setFocus();
    }, 100);
  }

  doSearch(event: any) {
    const query = event.target.value?.toLowerCase() || '';

    if (!query) {
      this.filteredCardList = this.tagsFilteredCardList;
      return;
    }

    this.filteredCardList = this.tagsFilteredCardList.filter((fc) => {
      const titleMatch = fc.title?.toLowerCase().includes(query);
      const bodyMatch = fc.body?.toLowerCase().includes(query);

      const genres = (fc.Medium?.genre || '')
        .split(',')
        .map((g: string) => g.trim().toLowerCase());

      const genreMatch = genres.some((g: string) => g.includes(query));

      return titleMatch || bodyMatch || genreMatch;
    });
  }
  cancelSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredCardList = this.tagsFilteredCardList;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
  }

  resetSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredCardList = this.CardList;
    this.tagsFilteredCardList = this.CardList;

    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
    this.tagsList = [];
  }

  viewReview(id: string) {
    this.router.navigate(['review-details', { id: id }]);
  }

  async loadReviews() {
    try {
      this.CardList = await this.reviewQueryService.getAllReviews();
      this.filteredCardList = this.CardList;
      this.tagsFilteredCardList = this.CardList;
    } catch (error) {
      console.log('error while loading reviews');
    }
  }

  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }
}
