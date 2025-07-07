import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { Message } from 'src/app/types';
import { TradeQueryService } from 'src/app/supabase/database-queries/trade-query.service';

@Component({
  selector: 'app-chat-list',
  templateUrl: './chat-list.page.html',
  styleUrls: ['./chat-list.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class ChatListPage implements OnInit {
  messages: Message[] = [];
  constructor(private tradeQueryService: TradeQueryService) {
    console.log(this.tradeQueryService.messages);
  }

  ngOnInit() {}
}
