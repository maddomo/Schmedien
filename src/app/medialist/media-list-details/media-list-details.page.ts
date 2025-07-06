import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LongPressDirective } from './longPress';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonIcon,
  IonSearchbar,
  IonToast,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular/standalone';
import { MedialistListQuerieService } from 'src/app/supabase/database-queries/medialist-list-query.service';
import { MediaCardComponent } from 'src/app/components/card/media-card/media-card.component';
import { ActivatedRoute } from '@angular/router';
import { Share } from '@capacitor/share';
import { Router } from '@angular/router';

interface Review {
  id: number;
  score: number;
}

interface Medium {
  id: number;
  releasedate?: string;
  mediatype?: string;
  title?: string;
  description?: string;
  genre?: string;
  authorid?: number;
  Review?: Review;
  picurl?: string;
}

@Component({
  selector: 'app-media-list-details',
  templateUrl: './media-list-details.page.html',
  styleUrls: ['./media-list-details.page.scss'],
  standalone: true,
  imports: [
    IonRefresherContent,
    IonRefresher,
    IonToast,
    IonIcon,
    IonButton,
    IonCol,
    IonRow,
    IonGrid,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    MediaCardComponent,
    IonSearchbar,
    IonToast,
    LongPressDirective,
  ],
})

/*
 * Diese Seite zeigt den Inhalt der Listen an
 */
export class MediaListDetailsPage implements OnInit {
  listName: string;
  listId: string | null;
  cardItem: Medium[] = [];
  isLoading = true;
  showSearchbar = false;
  searchText: string = '';
  toastMessage = '';
  isToastOpen = false;
  selectedCardIds: string[] = [];
  isLongPress: boolean = false;
  constructor(
    private route: ActivatedRoute,
    private mediaListQuery: MedialistListQuerieService,
    private router: Router,
    private location: Location
  ) {
    this.listId = '';
    this.listName = '';
  }

  async ngOnInit() {
    this.loadData();
  }

  async ionViewWillEnter() {
    this.loadData();
  }
  //Listeninhalte laden
  async loadData() {
    this.route.queryParams.subscribe((params) => {
      this.listName = params['name'];
    });

    this.listId = this.route.snapshot.paramMap.get('id') || '';

    try {
      const result = await this.mediaListQuery.getListItem(this.listId);
      console.log(result);
      if ('message' in result) {
        console.error('Fehler beim Laden:', result.message);
        this.cardItem = [];
      } else {
        this.cardItem = result;
        console.log('List Items erfolgreich geladen', this.cardItem);
      }
    } catch (err) {
      console.error('Fehler beim laden', err);
    } finally {
      this.isLoading = false;
    }
  }
  //Einzelne Karte mit Informationen bekommen
  getMediaData() {
    return (
      this.cardItem.map((medium) => ({
        id: medium.id ?? 0,
        title: medium.title ?? '',
        description: medium.description ?? '',
        type: medium.mediatype ?? '',
        img: medium.picurl,
        review: Array.isArray(medium.Review)
          ? medium.Review[0]?.score ?? 0
          : medium.Review?.score ?? 0,
        tag:
          typeof medium.genre === 'string'
            ? medium.genre.split(',').map((t) => t.trim())
            : [],
      })) || []
    );
  }

  trackById(index: number, item: any): number {
    return item.id;
  }

  showSearchbarClick() {
    this.showSearchbar = true;
  }

  closeSearchbarClick() {
    this.showSearchbar = false;
    this.searchText = '';
  }

  goBack() {
    this.location.back();
  }

  getfilteredLists(): any[] {
    const term = this.searchText.toLowerCase().trim();
    if (!term) {
      return this.getMediaData();
    }
    return this.getMediaData().filter((item) =>
      item.title.toLowerCase().includes(term)
    );
  }

  goToCardDetail(id: string) {
    if (this.isLongPress) return;
    this.router.navigate(['media-details', { id: id }]);
  }
  //Liste teilen
  shareList() {
    Share.canShare().then((canShare) => {
      if (canShare.value) {
        Share.share({
          title: this.listName,
          text: `Schau dir diese Liste an: http:/localhost:8100/media-list-details;id=${this.listId}`,
          dialogTitle: 'Liste teilen',
        })
          .then((v) => console.log('ok: ', v))
          .catch((err) => console.log(err));
      } else {
        this.toastMessage = 'Teilen auf diesem Gerät ist nicht möglich';
        this.isToastOpen = true;
      }
    });
  }
  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }
  //Zum löschen der Karten
  toggleSelection(id: string, event: Event) {
    event.stopPropagation(); // Verhindert, dass Karte geklickt wird
    const index = this.selectedCardIds.indexOf(id);
    if (index >= 0) {
      this.selectedCardIds.splice(index, 1);
    } else {
      this.selectedCardIds.push(id);
    }
  }

  isSelected(id: string): boolean {
    return this.selectedCardIds.includes(id);
  }

  async deleteCard() {
    try {
      this.listId = this.route.snapshot.paramMap.get('id') || '';
      const result = await this.mediaListQuery.deleteListItem(
        this.listId,
        this.selectedCardIds
      );

      console.log('Hier ist alles super', result);
      this.ngOnInit();
      this.exitSelection();
    } catch (error) {
      console.error('Hier ist nichts super', error);
    }
  }

  onLongPress(id: string) {
    if (!this.isLongPress) {
      this.isLongPress = true;
    }

    if (!this.selectedCardIds.includes(id)) {
      this.selectedCardIds.push(id);
    }
  }

  exitSelection() {
    this.isLongPress = false;
    this.selectedCardIds = [];
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (this.isLongPress) {
      const clickedElement = event.target as HTMLElement;

      if (!clickedElement.closest('app-media-card')) {
        this.exitSelection();
      }
    }
  }
  async doRefresh(event: any) {
    const minTime = this.delay(1000);
    const maxTime = new Promise((resolve) => setTimeout(resolve, 5000));

    try {
      const load = this.loadData();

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
