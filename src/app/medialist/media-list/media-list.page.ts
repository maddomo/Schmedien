import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MedialistListQuerieService } from 'src/app/supabase/database-queries/medialist-list-query.service';
import { CreateListEdgeService } from '../create-list-edge.service';
import { AuthService } from 'src/app/supabase/auth.service';
import { Subscription } from 'rxjs';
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
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';

interface MediaItem {
  id: string;
  createdat: string;
  updatedat: string;
  name: string;
  description: string;
}

@Component({
  selector: 'app-media-list',
  templateUrl: './media-list.page.html',
  styleUrls: ['./media-list.page.scss'],
  standalone: true,
  imports: [
    IonRefresherContent,
    IonRefresher,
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
    IonItem,
    IonList,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})

/*
 * Diese Seite ist für die Erstellung und das Anzeigen der Listen zuständig
 */
export class MediaListPage implements OnInit {
  session: any = null;
  showSearchbar = false;
  searchText = '';
  isEmpty = false;
  userid = '';
  isSignedin: boolean = false;
  private sessionSubscription!: Subscription;
  listItems: MediaItem[] = [];
  #searchbar: IonSearchbar | undefined;
  @ViewChild(IonSearchbar)
  set searchbar(sb: IonSearchbar) {
    if (sb) {
      setTimeout(() => sb.setFocus(), 1);
      this.#searchbar = sb;
    }
  }

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    private createListService: CreateListEdgeService,
    private toastCtrl: ToastController,
    private mediaListQuery: MedialistListQuerieService,
    private authService: AuthService
  ) {}

  async ngOnInit() {
    try {
      this.sessionSubscription = this.authService.sessionState$.subscribe(
        (isLoggedIn) => {
          this.isSignedin = isLoggedIn;
          if (isLoggedIn) {
            this.loadUserData();
          } else {
            this.clearUserData();
          }
        }
      );
      this.loadUserData();
    } catch (err) {
      console.error('Fehler beim Laden der Daten:', err);
      this.isEmpty = true;
    }
  }
  //userdaten laden
  async loadUserData() {
    const { data, error } = await this.authService.session();
    if (error) throw error;
    this.userid = data?.session?.user?.id || '';
    this.session = data.session;
    this.listItems = await this.mediaListQuery.getList(this.userid);
    this.isEmpty = this.listItems.length === 0;
  }
  //userdaten löschen
  clearUserData() {
    this.listItems = [];
    this.session = null;
    this.userid = '';
  }
  //suchleiste anzeigen
  showSearchbarClick() {
    this.showSearchbar = true;
  }
  //suchleiste schließen
  closeSearchbarClick() {
    this.showSearchbar = false;
    this.searchText = '';
  }
  //zur Liste navigieren
  goToDetails(id: string, name: string) {
    this.router.navigate(['media-list-details', { id: id }], {
      queryParams: { name: name },
    });
  }
  //die gesuchten Listen bekommen
  get filteredLists(): MediaItem[] {
    const term = this.searchText.toLowerCase().trim();
    if (!term) {
      return this.listItems;
    }
    return this.listItems.filter((list) =>
      list.name.toLowerCase().includes(term)
    );
  }

  //liste löschen
  async deleteList(id: string, slidingItem: IonItemSliding) {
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
          handler: async () => {
            await this.mediaListQuery.deleteList(id);
            this.ngOnInit();

            slidingItem.close();
          },
        },
      ],
    });
    await alert.present();
  }
  //Liste hinzufügen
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
              this.ngOnInit();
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
  //zum Login navigieren falls nicht angemeldet
  goToLogin() {
    this.router.navigate(['signup']);
  }
  //Seite per runerzeihen refreshen
  async doRefresh(event: any) {
    const minTime = this.delay(1000);
    const maxTime = new Promise((resolve) => setTimeout(resolve, 5000));

    try {
      const load = this.loadUserData();

      await Promise.race([Promise.all([load, minTime]), maxTime]);
    } catch (error) {
      console.error('Fehler beim Aktualisieren der Reviews:', error);
    } finally {
      event.target.complete();
    }
  }
  delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
