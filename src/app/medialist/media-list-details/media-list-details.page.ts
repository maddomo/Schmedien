import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonIcon,
  IonSearchbar,
} from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { MedialistListQuerieService } from 'src/app/supabase/database-queries/medialist-list-querie.service';
import { MediaCardComponent } from 'src/app/components/card/media-card/media-card.component';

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
    IonIcon,
    IonButton,
    IonCol,
    IonRow,
    IonGrid,
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    MediaCardComponent,
    IonSearchbar,
  ],
})
export class MediaListDetailsPage implements OnInit {
  listName: string;
  listId: string | null;
  cardItem: Medium[] = [];
  isLoading = true;
  showSearchbar = false;
  searchText: string = '';
  constructor(
    private route: ActivatedRoute,
    private mediaListQuery: MedialistListQuerieService
  ) {
    this.listId = '';
    this.listName = '';
  }

  async ngOnInit() {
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
    console.log('not implemented yet', id);
  }
}
