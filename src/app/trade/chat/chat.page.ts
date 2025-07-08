import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonFooter,
  IonItem,
  IonButton,
  IonButtons,
  IonTextarea,
  IonAvatar,
} from '@ionic/angular/standalone';
import { ModalController, NavParams } from '@ionic/angular';
import { AfterViewInit, ViewChild } from '@angular/core';
import type { Chat, newMessage } from 'src/app/types';
import { TradeQueryService } from 'src/app/supabase/database-queries/trade-query.service';
import { getChatKey } from '../chat-utils';
import { ImageService } from 'src/app/supabase/image.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [
    IonAvatar,
    IonTextarea,
    IonButtons,
    IonButton,
    IonItem,
    IonFooter,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class ChatPage implements OnInit, AfterViewInit {
  @Input() chat: Chat = {
    tradeItemId: '',
    tradeItemName: '',
    messages: [],
    from_user: { id: '', username: '' }, // Provide a default value
    to_user: { id: '', username: '' }, // Provide a default value
  }; // Provide a default value
  @Input() currentUserId: string = '';
  @ViewChild(IonContent) content: IonContent | undefined;
  @ViewChild('messageInput', { static: false }) messageInput!: IonTextarea;

  messages: any[] = [];
  newMessage: string = '';
  profileImageUrl: string =
    'https://avatar.iran.liara.run/public/boy?username=Ash';

  constructor(
    private modalCtrl: ModalController,
    private tradeQueryService: TradeQueryService,
    private imageService: ImageService
  ) {
    // Initialize chat if needed
    if (!this.chat) {
      this.chat = {
        tradeItemId: '',
        tradeItemName: '',
        messages: [],
        from_user: { id: '', username: '' }, // Replace with a valid default User object
        to_user: { id: '', username: '' }, // Replace with a valid default User object
      }; // Replace with a valid default Chat object
    }
  }

  inputMessage(event: CustomEvent) {
    this.newMessage = (event.detail?.value ?? '').toString();
  }

  sendMessage() {
    console.log('Sending:', this.newMessage); // <--- add this
    if (this.newMessage.trim()) {
      this.tradeQueryService
        .sendMessage(
          this.chat.tradeItemId,
          this.currentUserId,
          this.isMine(this.chat.to_user.id)
            ? this.chat.from_user.id
            : this.chat.to_user.id,
          this.newMessage
        )
        .then(() => {
          this.newMessage = ''; // Clear the input field after sending
        })
        .catch((error) => {
          console.error('Error sending message:', error);
        });
    }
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
          if (
            getChatKey(
              newMessage.tradeitem_id,
              newMessage.from_id,
              newMessage.to_id
            ) ===
            getChatKey(
              this.chat.tradeItemId,
              this.chat.from_user.id,
              this.chat.to_user.id
            )
          ) {
            this.messages.push({
              text: newMessage.text,
              created_at: newMessage.created_at,
              from_id: newMessage.from_id,
              to_id: newMessage.to_id,
            });
            setTimeout(() => {
              console.log(this.content);
              this.content?.scrollToBottom(300);
            }, 100);
          }
        }
      )
      .subscribe();
  }

  handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault(); // verhindert Zeilenumbruch
      this.sendMessage();
    }
  }

  returnMessage() {
    return this.messages;
  }

  isMine(id: string): boolean {
    return id === this.currentUserId;
  }

  close() {
    this.modalCtrl.dismiss();
    this.chat = {
      tradeItemId: '',
      tradeItemName: '',
      messages: [],
      from_user: { id: '', username: '' }, // Provide a default value
      to_user: { id: '', username: '' }, // Provide a default value
    }; // Provide a default value
    this.messages = [];
  }

  async ngOnInit() {
    this.profileImageUrl = await this.imageService.getImageUrl(
      this.isMine(this.chat.to_user.id)
        ? this.chat.from_user.id
        : this.chat.to_user.id
    );
    this.messages = this.chat.messages || [];
    this.subscribeToNewMessages();
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.messageInput.setFocus();
    }, 300);
  }
}
