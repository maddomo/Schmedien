import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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
  IonItem,
  IonLabel,
  IonButton,
} from '@ionic/angular/standalone';

import { TradeService } from '../trade-service';
import { ChatPage } from '../chat/chat.page';

@Component({
  selector: 'app-trade-list',
  templateUrl: './trade-list.page.html',
  styleUrls: ['./trade-list.page.scss'],
  standalone: true,
  imports: [
    IonButton,
    IonLabel,
    IonItem,
    IonAccordion,
    IonAccordionGroup,
    IonCol,
    IonRow,
    IonContent,
    IonHeader,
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

  constructor(
    private tradeService: TradeService,
    private modalController: ModalController
  ) {}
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
}
