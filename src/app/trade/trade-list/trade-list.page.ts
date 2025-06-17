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
} from '@ionic/angular/standalone';
import { Platform } from '@ionic/angular';

import { TradeService } from '../trade-service';
import { ChatPage } from '../chat/chat.page';

@Component({
  selector: 'app-trade-list',
  templateUrl: './trade-list.page.html',
  styleUrls: ['./trade-list.page.scss'],
  standalone: true,
  imports: [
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

  public trade_list = [
    {
      id: 1,
      bookId: 1,
      title: 'Der Herr der Ringe',
      type: 'Buch',
      description: 'J.R.R. Tolkien',
      tag: ['Fantasy', 'Abenteuer'],
      releaseDate: this.formatDate('1954-07-29'),
    },
    {
      id: 2,
      bookId: 2,
      title: '1984',
      type: 'Buch',
      description: 'George Orwell',
      tag: ['Dystopie', 'Roman'],
      releaseDate: this.formatDate('1949-06-08'),
    },
    {
      id: 3,
      bookId: 3,
      title: 'Harry Potter und der Stein der Weisen',
      type: 'Buch',
      description: 'J.K. Rowling',
      tag: ['Fantasy', 'Jugendbuch'],
      releaseDate: this.formatDate('1997-06-26'),
    },
  ];
  isAndroid = false;

  constructor(
    private tradeService: TradeService,
    private modalController: ModalController,
    private platform: Platform
  ) {
    this.isAndroid = this.platform.is('android');
  }

  filteredTradeList = this.trade_list;
  tagsList: String[] = [];
  sort_id = 1;

  ngOnInit() {}
  getAmountOfMedia(media_id: number): number {
    return this.tradeService.getTradeList(media_id).length;
  }

  formatDate(isoDate: string): string {
    const [year, month, day] = isoDate.split('-');
    return `${day}.${month}.${year}`;
  }
  getAvailableTrades(media_id: number) {
    return this.tradeService.getTradeList(media_id);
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
      this.filteredTradeList = this.trade_list.filter((tl) =>
        tl.tag.some((t) => selectedTags.includes(t))
      );
      this.tagsList = selectedTags;
    } else {
      this.filteredTradeList = this.trade_list;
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
      this.filteredTradeList = this.trade_list;
    }

    if (query === '') {
      this.filteredTradeList = this.trade_list;
    }
    this.filteredTradeList = this.trade_list.filter(
      (tl) =>
        tl.title.toLowerCase().includes(query) ||
        tl.description.toLocaleLowerCase().includes(query)
    );
  }

  cancelSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredTradeList = this.trade_list;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
  }

  resetSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredTradeList = this.trade_list;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
    this.tagsList = [];
  }
  removeTags(tag: String) {
    this.tagsList = this.tagsList.filter((t) => t !== tag);
    if (this.tagsList.length === 0) this.filteredTradeList = this.trade_list;
    else {
      this.filteredTradeList = this.trade_list.filter((trade) =>
        trade.tag.some((t) => this.tagsList.includes(t))
      );
    }
  }
  sort(sort_id: number, media_id?: number) {
    if (sort_id === 1) {
      this.filteredTradeList = [...this.filteredTradeList].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    } else if (sort_id === 2) {
      this.filteredTradeList = [...this.filteredTradeList].sort((a, b) =>
        b.title.localeCompare(a.title)
      );
    }
  }
  toggleSortOrder() {
    this.sort_id = this.sort_id === 1 ? 2 : 1;
    this.sort(this.sort_id);
  }
}
