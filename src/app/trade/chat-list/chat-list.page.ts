import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonLabel,
  IonItem,
  IonList,
  IonCol,
  IonRow,
  IonButton,
  IonIcon,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular/standalone';
import type { Message, Chat, newMessage } from 'src/app/types';
import { TradeQueryService } from 'src/app/supabase/database-queries/trade-query.service';
import { RealtimeChannel } from '@supabase/supabase-js';
import { ChatPage } from '../chat/chat.page';
import { ModalController } from '@ionic/angular';
import type { User } from '@supabase/supabase-js';
import { AuthService } from 'src/app/supabase/auth.service';
import { getChatKey } from '../chat-utils';
import { Platform } from '@ionic/angular';

@Component({
  selector: 'app-chat-list',
  templateUrl: './chat-list.page.html',
  styleUrls: ['./chat-list.page.scss'],
  standalone: true,
  imports: [
    IonIcon,
    IonButton,
    IonRefresherContent,
    IonRefresher,
    IonRow,
    IonCol,
    IonList,
    IonItem,
    IonLabel,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
  providers: [ModalController],
})
export class ChatListPage implements OnInit {
  chats: Chat[] = [];
  user: User | null = null;
  private messagesSubscription: RealtimeChannel | null = null;
  isAndriod: boolean = false;

  constructor(
    private tradeQueryService: TradeQueryService,
    private authService: AuthService,
    private modalController: ModalController,
    private platform: Platform
  ) {}

  ngOnInit() {
    if (this.platform.is('android')) {
      this.isAndriod = true;
    } else {
      this.isAndriod = false;
    }
    this.loadMessages();
    this.subscribeToNewMessages();
    this.loadUserData();
  }
  async loadUserData() {
    this.user = await this.authService.getUser();
  }
  private async loadMessages() {
    try {
      const messages = await this.tradeQueryService.getMessages();
      this.organizeMessages(messages);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  }

  doRefresh(event: any) {
    this.loadMessages();
    setTimeout(() => {
      event.target.complete();
    }, 1000);
  }

  isMine(id: string): boolean {
    return id === this.user?.id;
  }

  private organizeMessages(messages: Message[]) {
    const chatMap: { [key: string]: Chat } = {};

    messages.forEach((message) => {
      const chatKey = getChatKey(
        message.tradeitem_id,
        message.from_user.id,
        message.to_user.id
      );

      if (!chatMap[chatKey]) {
        chatMap[chatKey] = {
          tradeItemId: message.tradeitem_id,
          tradeItemName: message.tradeitem?.Medium?.title || 'Unknown',
          from_user: message.from_user,
          to_user: message.to_user,
          messages: [],
          picurl: message.tradeitem?.Medium?.picurl || null,
        };
      }

      chatMap[chatKey].messages.push({
        from_id: message.from_user.id,
        to_id: message.to_user.id,
        text: message.text,
        created_at: message.created_at,
      });
    });

    this.chats = Object.values(chatMap);
  }

  private async subscribeToNewMessages() {
    (await this.tradeQueryService.subscribeToMessages())
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'Message',
        },
        (payload) => {
          console.log('New message received:', payload);
          const newMessage = payload.new as newMessage;
          this.addMessageToChat(newMessage);
        }
      )
      .subscribe();
  }

  private addMessageToChat(message: newMessage) {
    const chatKey = getChatKey(
      message.tradeitem_id,
      message.from_id,
      message.to_id
    );

    const existingChat = this.chats.find((chat) => {
      const existingChatKey = getChatKey(
        chat.tradeItemId,
        chat.from_user.id,
        chat.to_user.id
      );
      return existingChatKey === chatKey;
    });

    if (existingChat) {
      existingChat.messages.push({
        from_id: message.from_id,
        to_id: message.to_id,
        text: message.text,
        created_at: message.created_at,
      });
    } else {
      this.loadMessages(); // Reload messages if the chat doesn't exist
    }
  }

  async openChat(chat: Chat) {
    const modal = await this.modalController.create({
      component: ChatPage,
      componentProps: {
        chat: chat,
        currentUserId: this.user?.id || '',
      },
    });
    await modal.present();
  }
}
