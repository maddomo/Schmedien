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
} from '@ionic/angular/standalone';
import { ModalController, NavParams } from '@ionic/angular';
import { AfterViewInit, ViewChild } from '@angular/core';
import { Platform } from '@ionic/angular';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [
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
  @Input() user: any;
  @ViewChild(IonContent) content: IonContent | undefined;
  @ViewChild('messageInput', { static: false }) messageInput!: IonTextarea;

  inputModel: String = '';
  messages: any[] = [];
  newMessage: string = '';
  nextId = 3;
  isAndroid = false;

  constructor(private modalCtrl: ModalController, private platform: Platform) {
    this.isAndroid = this.platform.is('android');
  }

  inputMessage(event: CustomEvent) {
    this.newMessage = (event.detail?.value ?? '').toString();
  }

  sendMessage() {
    console.log('Sending:', this.newMessage); // <--- add this

    if (this.newMessage.trim()) {
      this.messages.push({
        id: this.nextId++,
        text: this.newMessage,
        fromMe: true,
      });
      this.newMessage = '';
      setTimeout(() => {
        this.content?.scrollToBottom(300);
      }, 100);
    }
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

  close() {
    this.modalCtrl.dismiss();
  }

  ngOnInit() {
    this.messages = [
      { id: 1, text: 'Hello!', fromMe: false },
      { id: 2, text: 'Hi, how can I help you?', fromMe: true },
    ];
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.messageInput.setFocus();
    }, 300);
  }
}
