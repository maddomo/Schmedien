import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CreateListEdgeService } from '../create-list-edge.service';
import {
  ToastController,
  AlertController,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonButtons,
  IonButton,
  IonIcon,
  IonSearchbar,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonFab,
  IonFabButton,
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { NavbarComponent } from 'src/app/components/navbar/navbar.component';

interface MediaItem {
  name: string;
  value: number;
  id: number;
}

@Component({
  selector: 'app-media-list',
  templateUrl: './media-list.page.html',
  styleUrls: ['./media-list.page.scss'],
  standalone: true,
  imports: [
    IonFabButton,
    IonFab,
    IonCardContent,
    IonCardTitle,
    IonCardHeader,
    IonCard,
    IonItemOption,
    IonLabel,
    IonItemOptions,
    IonItemSliding,
    IonSearchbar,
    IonIcon,
    IonButton,
    IonButtons,
    IonItem,
    IonList,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    NavbarComponent,
  ],
})
export class MediaListPage implements OnInit {
  showSearchbar = false;
  searchText = '';
  isEmpty = false;
  #searchbar: IonSearchbar | undefined;
  @ViewChild(IonSearchbar)
  set searchbar(sb: IonSearchbar) {
    if (sb) {
      setTimeout(() => sb.setFocus(), 1);
      this.#searchbar = sb;
    }
  }

  dummyListitems = [
    { name: 'Favorite', value: 12, id: 0 },
    { name: 'Horror', value: 10, id: 1 },
    { name: 'Daniels Dummkölpfe', value: 8, id: 2 },
    { name: 'Mangas', value: 3, id: 3 },
    { name: 'Star Wars', value: 4, id: 4 },
  ];

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    private createListService: CreateListEdgeService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.isEmpty = this.dummyListitems.length === 0;
  }

  showSearchbarClick() {
    this.showSearchbar = true;
  }

  closeSearchbarClick() {
    this.showSearchbar = false;
    this.searchText = '';
  }

  goToDetails() {
    console.log('not implemented yet');
  }

  get filteredLists(): MediaItem[] {
    const term = this.searchText.toLowerCase().trim();
    if (!term) {
      return this.dummyListitems;
    }
    return this.dummyListitems.filter((list) =>
      list.name.toLowerCase().includes(term)
    );
  }

  //liste löschen
  async deleteList(id: number | null, slidingItem: IonItemSliding) {
    const alert = await this.alertCtrl.create({
      header: 'Wollen Sie die Liste wirklich löschen?',
      message: '',
      buttons: [
        {
          text: 'Abbrechen',
          role: 'cancel',
          handler: () => {
            slidingItem.close();
          },
        },
        {
          text: 'Löschen',
          role: 'destructive',
          handler: () => {
            console.log('not implemented yet');
            slidingItem.close();
          },
        },
      ],
    });
    await alert.present();
  }

  async addList() {
    const alert = await this.alertCtrl.create({
      header: 'Erstelle deine Liste',
      inputs: [
        {
          name: 'name',
          placeholder: 'Name*',
        },
        {
          name: 'description',
          type: 'textarea',
          placeholder: 'Beschreibung',
        },
      ],
      buttons: [
        {
          text: 'Abbrechen',
          role: 'destructive',
        },
        {
          text: 'Erstellen',
          handler: async (alertData) => {
            console.log(alertData);
            const name = alertData.name?.trim();

            if (!name) {
              const toast = await this.toastCtrl.create({
                message: 'Name darf nicht leer sein.',
                duration: 2000,
                color: 'danger',
                position: 'bottom',
              });
              await toast.present();
              return false; // Alert bleibt offen
            }
            try {
              await this.createListService.createList(alertData);
              console.log('Upload Erfolgreich');
            } catch (error) {
              console.error('Fehler beim Hochladen', error);
            }
            return true;
          },
        },
      ],
    });
    await alert.present();
  }
}
