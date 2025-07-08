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
  IonCard,
  IonButtons,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular/standalone';

import { OfferUploadPage } from '../offer-upload/offer-upload.page';
import { TradeQueryService } from 'src/app/supabase/database-queries/trade-query.service';
import type { Medium, TradeItem } from 'src/app/types';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/supabase/auth.service';
import { Router } from '@angular/router';
import type { User } from '@supabase/supabase-js';
import { LongPressDirective } from 'src/app/components/longPress';

@Component({
  selector: 'app-my-requests',
  templateUrl: './my-requests.page.html',
  styleUrls: ['./my-requests.page.scss'],
  standalone: true,
  imports: [
    IonRefresherContent,
    IonRefresher,
    IonButtons,
    IonCard,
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
    LongPressDirective,
    IonFabButton,
    IonFab,
  ],
  providers: [ModalController],
})
export class MyRequestsPage implements OnInit {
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
  tagsList: String[] = [];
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
  selectedMediaIds: string[] = [];
  isLongPress: boolean = false;

  constructor(
    private tradelistQueryService: TradeQueryService,
    private modalController: ModalController,
    private authService: AuthService,
    private router: Router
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

  getState(mediaId: string): string {
    const trade = this.tradeList.find((trade) => trade.Medium.id === mediaId);
    return trade ? this.stateMapping[trade.state] : '';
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
      .then((tradeList) => {
        this.tradeList = tradeList.filter(
          (trade) => trade.User.id === this.user?.id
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

  formatDate(isoDate: string): string {
    const [year, month, day] = isoDate.split('-');
    return `${day}.${month}.${year}`;
  }
  async selectTags() {
    const modal = await this.modalController.create({
      component: TagsPickerPage,
      cssClass: 'small-modal', // CSS-Klasse definieren
    });
    await modal.present();

    const { data: selectedTags } = await modal.onWillDismiss();

    if (selectedTags && selectedTags.length > 0) {
      this.filteredTradeList = this.tradeList.filter((tl) => {
        const genres = tl.Medium.genre.split(',').map((genre) => genre.trim());
        console.log(genres);
        return genres.some((t: string) => selectedTags.includes(t.trim()));
      });
      this.tagsList = selectedTags;
    } else {
      this.filteredTradeList = this.tradeList;
      this.tagsList = [];
    }
    console.log('Gefilterte Tags:', selectedTags);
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
    this.filteredTradeList = this.tradeList.filter(
      (tl) =>
        tl.Medium.title.toLowerCase().includes(query) ||
        tl.Medium.description.toLocaleLowerCase().includes(query)
    );
    this.setMediaList();
  }

  cancelSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredTradeList = this.tradeList;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
    this.setMediaList();
  }

  resetSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredTradeList = this.tradeList;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
    this.tagsList = [];
    this.setMediaList();
  }
  removeTags(tag: String) {
    this.tagsList = this.tagsList.filter((t) => t !== tag);
    if (this.tagsList.length === 0) this.filteredTradeList = this.tradeList;
    else {
      this.filteredTradeList = this.tradeList.filter((trade) => {
        const genres = trade.Medium.genre
          .split(',')
          .map((genre) => genre.trim());
        return genres.some((t) => this.tagsList.includes(t));
      });
    }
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
  goToLogin() {
    this.router.navigate(['signup']);
  }
  async uploadOffer() {
    const modal = await this.modalController.create({
      component: OfferUploadPage,
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) this.getTradeList();
  }

  toggleSelection(id: string) {
    if (!this.isLongPress) {
      return;
    }
    const index = this.selectedMediaIds.indexOf(id);
    if (index >= 0) {
      this.selectedMediaIds.splice(index, 1);
    } else {
      this.selectedMediaIds.push(id);
    }
    if (this.selectedMediaIds.length == 0) {
      this.isLongPress = false;
    }
  }

  onLongPress(id: string) {
    if (this.isLongPress) return;
    this.isLongPress = true;
    this.selectedMediaIds.push(id);
  }

  exitSelection() {
    this.isLongPress = false;
    this.selectedMediaIds = [];
  }

  isSelected(id: string): boolean {
    return this.selectedMediaIds.includes(id);
  }
  deleteRequests() {
    if (this.selectedMediaIds.length === 0) {
      console.warn('Keine Medien ausgewählt zum Löschen.');
      return;
    }
    this.tradelistQueryService
      .deleteRequests(this.selectedMediaIds)
      .then(() => {
        console.log('Anfragen erfolgreich gelöscht');
        this.getTradeList();
        this.exitSelection();
      })
      .catch((error) => {
        console.error('Fehler beim Löschen der Anfragen:', error);
      });
  }
}
