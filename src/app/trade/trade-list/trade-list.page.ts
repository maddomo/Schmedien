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
} from '@ionic/angular/standalone';

import { ChatPage } from '../chat/chat.page';
import { TradelistQueryService } from 'src/app/supabase/database-queries/tradelist-query.service';
import type { Medium, TradeItem } from 'src/app/types';
import { OfferUploadPage } from '../offer-upload/offer-upload.page';

@Component({
  selector: 'app-trade-list',
  templateUrl: './trade-list.page.html',
  styleUrls: ['./trade-list.page.scss'],
  standalone: true,
  imports: [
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

  tradeList: TradeItem[] = [];
  filteredTradeList: TradeItem[] = [];
  mediaList: Medium[] = [];
  tagsList: String[] = [];
  sortId = 1;
  stateMapping: Record<number, string> = {
    0: 'neu',
    1: 'sehr gut',
    2: 'gut',
    3: 'mängel',
  };

  constructor(
    private tradelistQueryService: TradelistQueryService,
    private modalController: ModalController
  ) {}

  ngOnInit() {
    this.getTradeList();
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
    this.tradelistQueryService
      .getList()
      .then((tradeList) => {
        this.tradeList = tradeList;
        this.filteredTradeList = this.tradeList;
        this.setMediaList();
      })
      .catch((error) => {
        console.error('Error fetching trade list:', error);
      });
  }

  formatDate(isoDate: string): string {
    const [year, month, day] = isoDate.split('-');
    return `${day}.${month}.${year}`;
  }
  getAvailableTrades(mediaId: string) {
    return this.tradeList.filter((trade) => trade.Medium.id === mediaId);
  }
  async openChat(user: any) {
    const modal = await this.modalController.create({
      component: ChatPage,
      componentProps: {
        user: user,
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

    const { data: selectedTags } = await modal.onWillDismiss();

    if (selectedTags && selectedTags.length > 0) {
      this.filteredTradeList = this.tradeList.filter((tl) => {
        const genres = tl.Medium.genre.split(',').map((genre) => genre.trim());
        genres.some((t) => selectedTags.includes(t));
      });
      this.tagsList = selectedTags;
    } else {
      this.filteredTradeList = this.tradeList;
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
        genres.some((t) => this.tagsList.includes(t));
      });
    }
  }
  sort(sort_id: number) {
    if (sort_id === 1) {
      this.filteredTradeList = [...this.filteredTradeList].sort((a, b) =>
        a.Medium.title.localeCompare(b.Medium.title)
      );
    } else if (sort_id === 2) {
      this.filteredTradeList = [...this.filteredTradeList].sort((a, b) =>
        b.Medium.title.localeCompare(a.Medium.title)
      );
    }
  }
  toggleSortOrder() {
    this.sortId = this.sortId === 1 ? 2 : 1;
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
}
