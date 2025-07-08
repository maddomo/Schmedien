import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TagsPickerPage } from 'src/app/dashboard/filtertags/tags-picker/tags-picker.page';
import { ModalController } from '@ionic/angular';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonSearchbar,
  IonRow,
  IonCol,
  IonAccordionGroup,
  IonAccordion,
  IonButton,
  IonIcon,
  IonFab,
  IonFabButton,
  IonGrid,
  IonCard,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular/standalone';

import { ChatPage } from '../chat/chat.page';
import { TradeQueryService } from 'src/app/supabase/database-queries/trade-query.service';
import type { Medium, TradeItem } from 'src/app/types';
import { OfferUploadPage } from '../offer-upload/offer-upload.page';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/supabase/auth.service';
import { Router } from '@angular/router';
import type { User } from '@supabase/supabase-js';
import { ImageService } from 'src/app/supabase/image.service';

@Component({
  selector: 'app-trade-list',
  templateUrl: './trade-list.page.html',
  styleUrls: ['./trade-list.page.scss'],
  imports: [
    IonRefresherContent,
    IonRefresher,
    IonCard,
    IonGrid,
    IonFabButton,
    IonFab,
    IonIcon,
    IonButton,
    IonAccordion,
    IonAccordionGroup,
    IonCol,
    IonRow,
    IonContent,
    IonHeader,
    IonSearchbar,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
  providers: [ModalController],
})
export class TradeListPage implements OnInit {
  searchVisible = false;
  #searchbar: IonSearchbar | undefined;
  @ViewChild('searchbar', { static: false }) searchbar!:
    | IonSearchbar
    | undefined;
  user: User | null = null;
  private sessionSubscription!: Subscription;
  isSignedin: boolean = false;

  tradeList: TradeItem[] = [];
  filteredTradeList: TradeItem[] = [];
  mediaList: Medium[] = [];
  tagsList: string[] = [];
  typesList: string[] = [];
  tagsFilteredTradeList: TradeItem[] = [];

  sortId = 2;
  stateMapping: Record<number, string> = {
    0: 'neu',
    1: 'sehr gut',
    2: 'gut',
    3: 'mängel',
  };

  sortMapping: Record<number, string> = {
    0: 'A-Z',
    1: 'Z-A',
    2: 'Neuste Zuerst',
    3: 'Älteste Zuerst',
  };
  constructor(
    private tradelistQueryService: TradeQueryService,
    private modalController: ModalController,
    private authService: AuthService,
    private router: Router,
    private imageService: ImageService
  ) {}

  async ngOnInit() {
    try {
      this.sessionSubscription = this.authService.sessionState$.subscribe(
        (isLoggedIn) => {
          this.isSignedin = isLoggedIn;
          if (isLoggedIn) {
            this.loadUserData();
            this.getTradeList();
          } else {
            this.clearUserData();
          }
        }
      );
      this.loadUserData();
      this.getTradeList();
    } catch (err) {
      console.error('Fehler beim Laden des Benutzers:', err);
    }
  }
  async loadUserData() {
    this.user = await this.authService.getUser();
  }
  clearUserData() {
    this.user = null;
    this.tradeList = [];
    this.filteredTradeList = [];
    this.mediaList = [];
  }
  getAmountOfMedia(mediaId: string): number {
    return this.tradeList.filter((trade) => trade.Medium.id === mediaId).length;
  }

  setMediaList() {
    this.mediaList = this.filteredTradeList
      .map((trade) => trade.Medium)
      .filter(
        (medium, index, self) =>
          index === self.findIndex((m) => m.id === medium.id)
      );
  }

  getTradeList() {
    if (!this.isSignedin) {
      this.tradeList = [];
      this.filteredTradeList = [];
      return;
    }
    this.tradelistQueryService
      .getList()
      .then(async (tradeList) => {
        // Fetch image URLs for each trade item
        const tradeListWithImages = await Promise.all(
          tradeList.map(async (trade) => {
            const imageUrl = await this.getImageUrl(trade.User.id);
            return { ...trade, userImageUrl: imageUrl };
          })
        );

        this.tradeList = tradeListWithImages.filter(
          (trade) => trade.User.id !== this.user?.id
        );
        this.filteredTradeList = this.tradeList;
        this.setMediaList();
      })
      .catch((error) => {
        console.error('Error fetching trade list:', error);
      });
  }

  doRefresh(event: any) {
    this.getTradeList();
    setTimeout(() => {
      event.target.complete();
    }, 1000);
  }

  async getImageUrl(userId: string): Promise<string> {
    try {
      const url = await this.imageService.getImageUrl(userId);
      console.log(`Image URL for user ${userId}:`, url); // Debugging
      return url;
    } catch (error) {
      console.error(`Error fetching image URL for user ${userId}:`, error);
      return 'assets/default-user.png'; // Return a default image on error
    }
  }

  formatDate(isoDate: string): string {
    const [year, month, day] = isoDate.split('-');
    return `${day}.${month}.${year}`;
  }
  getAvailableTrades(mediaId: string) {
    return this.tradeList.filter((trade) => trade.Medium.id === mediaId);
  }
  async openChat(tradeItemId: string) {
    const tradeItem = this.tradeList.find((trade) => trade.id === tradeItemId);
    const modal = await this.modalController.create({
      component: ChatPage,
      componentProps: {
        chat: {
          tradeItemId: tradeItemId,
          tradeItemName: tradeItem?.Medium.title,
          from_user: {
            id: this.user?.id,
            username: this.user?.user_metadata?.['username'],
          },
          to_user: {
            id: tradeItem?.User.id,
            username: tradeItem?.User.username,
          },
        },
        currentUserId: this.user?.id,
      },
    });
    await modal.present();
  }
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

      if (selectedTypes.length > 0 || selectedTags.length > 0) {
        if (selectedTags && selectedTags.length > 0) {
          this.filteredTradeList = this.tradeList.filter((trade) =>
            trade.Medium?.genre
              .split(',')
              .some((t: string) => selectedTags.includes(t.trim()))
          );
          this.tagsFilteredTradeList = this.filteredTradeList;
        }
        this.tagsList = selectedTags;
        this.typesList = selectedTypes;
        this.filteredTradeList = this.filteredTradeList.filter((trade) => {
          const tradeType = trade.Medium?.mediatype;
          const tradeGenres = (trade.Medium?.genre || '')
            .split(',')
            .map((g: string) => g.trim());

          const matchesType =
            selectedTypes.length === 0 || selectedTypes.includes(tradeType);
          const matchesTag =
            selectedTags.length === 0 ||
            tradeGenres.some((tag: string) => selectedTags.includes(tag));

          return matchesType && matchesTag;
        });
        this.tagsFilteredTradeList = this.filteredTradeList;
      } else {
        this.filteredTradeList = this.tradeList;
        this.tagsList = [];
        this.typesList = [];
      }
    }
    this.setMediaList();
  }

  removeType(type: string) {
    this.typesList = this.typesList.filter((t) => t !== type);

    const selectedTags = this.tagsList;
    const selectedTypes = this.typesList;

    if (this.tagsList.length === 0 && this.typesList.length === 0) {
      this.filteredTradeList = this.tradeList;
      this.tagsFilteredTradeList = this.tradeList;
    } else {
      this.tagsFilteredTradeList = this.tradeList.filter((trade) => {
        const cardGenres: string[] = (trade.Medium?.genre || '')
          .split(',')
          .map((t: string) => t.trim());

        const matchesTag =
          selectedTags.length === 0 ||
          cardGenres.some((g: string) => selectedTags.includes(g));

        const matchesType =
          selectedTypes.length === 0 ||
          selectedTypes.includes(trade.Medium?.mediatype);
        return matchesTag && matchesType;
      });
      this.filteredTradeList = this.tagsFilteredTradeList;
    }
    this.searchVisible = false;
    this.setMediaList();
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
      this.filteredTradeList = this.tradeList;
    }

    if (query === '') {
      this.filteredTradeList = this.tradeList;
    }
    this.filteredTradeList = this.tagsFilteredTradeList.filter((tl) => {
      const titleMatch = tl.Medium.title.toLowerCase().includes(query);

      const bodyMatch = tl.Medium.description
        .toLocaleLowerCase()
        .includes(query);

      const genres = (tl.Medium?.genre || '')
        .split(',')
        .map((g: string) => g.trim().toLowerCase());

      const genreMatch = genres.some((g: string) => g.includes(query));

      return titleMatch || bodyMatch || genreMatch;
    });
    this.setMediaList();
  }

  cancelSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredTradeList = this.tagsFilteredTradeList;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
    this.setMediaList();
  }

  resetSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredTradeList = this.tradeList;
    this.tagsFilteredTradeList = this.tradeList;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
    this.tagsList = [];
    this.setMediaList();
  }
  removeTags(tag: string) {
    this.tagsList = this.tagsList.filter((t) => t !== tag);

    const selectedTags = this.tagsList;
    const selectedTypes = this.typesList;

    if (this.tagsList.length === 0 && this.typesList.length === 0) {
      this.filteredTradeList = this.tradeList;
      this.tagsFilteredTradeList = this.tradeList;
    } else {
      this.tagsFilteredTradeList = this.tradeList.filter((trade) => {
        const cardGenres: string[] = (trade.Medium?.genre || '')
          .split(',')
          .map((t: string) => t.trim());

        const matchesTag =
          selectedTags.length === 0 ||
          cardGenres.some((g: string) => selectedTags.includes(g));

        const matchesType =
          selectedTypes.length === 0 ||
          selectedTypes.includes(trade.Medium?.mediatype);

        return matchesTag && matchesType;
      });
      this.filteredTradeList = this.tagsFilteredTradeList;
    }
    this.searchVisible = false;
    this.setMediaList();
  }
  sort(sort_id: number) {
    if (sort_id === 0) {
      this.filteredTradeList = [...this.filteredTradeList].sort((a, b) =>
        a.Medium.title.localeCompare(b.Medium.title)
      );
    } else if (sort_id === 1) {
      this.filteredTradeList = [...this.filteredTradeList].sort((a, b) =>
        b.Medium.title.localeCompare(a.Medium.title)
      );
    } else if (sort_id === 2) {
      this.filteredTradeList = [...this.filteredTradeList].sort((a, b) =>
        b.created_at.localeCompare(a.created_at)
      );
    } else if (sort_id === 3) {
      this.filteredTradeList = [...this.filteredTradeList].sort((a, b) =>
        a.created_at.localeCompare(b.created_at)
      );
    }

    this.setMediaList();
  }
  toggleSortOrder() {
    this.sortId = (this.sortId + 1) % 4;
    this.sort(this.sortId);
  }
  async uploadOffer() {
    const modal = await this.modalController.create({
      component: OfferUploadPage,
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) this.getTradeList();
  }
  goToLogin() {
    this.router.navigate(['signup']);
  }
}
