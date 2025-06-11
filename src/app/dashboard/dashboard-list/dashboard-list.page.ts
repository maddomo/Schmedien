import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ReviewQueryService } from 'src/app/supabase/database-queries/review-query.service';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonSearchbar,
  IonButton,
  IonIcon,
  IonText,
} from '@ionic/angular/standalone';
import { ReviewCardComponent } from 'src/app/components/card/review-card/review-card.component';
import { TagsPickerPage } from '../filtertags/tags-picker/tags-picker.page';
import { ModalController } from '@ionic/angular';
import { NavbarComponent } from '../../components/navbar/navbar.component';
@Component({
  selector: 'app-dashboard-list',
  templateUrl: './dashboard-list.page.html',
  styleUrls: ['./dashboard-list.page.scss'],
  standalone: true,
  imports: [
    IonText,
    IonIcon,
    IonButton,
    IonContent,
    IonHeader,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonGrid,
    IonRow,
    IonCol,
    ReviewCardComponent,
    IonSearchbar,
    TagsPickerPage,
    NavbarComponent,
  ],
  providers: [ModalController],
})
export class DashboardListPage implements OnInit {
  searchVisible = false;
  #searchbar: IonSearchbar | undefined;
  @ViewChild('searchbar', { static: false }) searchbar!:
    | IonSearchbar
    | undefined;

  CardList: any[] = [];

  constructor(
    private modalController: ModalController,
    private router: Router,
    private reviewQueryService: ReviewQueryService
  ) {}

  async ngOnInit() {
    await this.loadReviews();
  }

  filteredCardList = this.CardList;
  tagsList: String[] = [];
  /*
  async selectTags() {
    const modal = await this.modalController.create({
      component: TagsPickerPage,
      cssClass: 'small-modal', // CSS-Klasse definieren
    });
    await modal.present();

    const { data: selectedTags } = await modal.onWillDismiss();

    if (selectedTags && selectedTags.length > 0) {
      this.filteredCardList = this.CardList.filter((card) =>
        card.tag.some((t) => selectedTags.includes(t))
      );
      this.tagsList = selectedTags;
    } else {
      this.filteredCardList = this.CardList;
      this.tagsList = [];
    }

    console.log('Gefilterte Tags:', selectedTags);
  }
  */

  async selectTags() {}

  toggleSearchbar() {
    this.searchVisible = !this.searchVisible;
    setTimeout(() => {
      this.searchbar?.setFocus();
    }, 100);
  }

  doSearch(event: any) {
    const query = event.target.value?.toLowerCase() || '';
    if (query === undefined || query === null) {
      this.filteredCardList = this.CardList;
    }

    if (query === '') {
      this.filteredCardList = this.CardList;
    }
    this.filteredCardList = this.CardList.filter(
      (fc) =>
        fc.title.toLowerCase().includes(query) ||
        fc.description.toLocaleLowerCase().includes(query)
    );
  }

  cancelSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredCardList = this.CardList;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
  }

  resetSearch() {
    this.searchVisible = !this.searchVisible;

    this.filteredCardList = this.CardList;
    if (this.#searchbar) {
      this.#searchbar.value = '';
    }
    this.tagsList = [];
  }
  /*
  removeTags(tag: String) {
    this.tagsList = this.tagsList.filter((t) => t !== tag);
    if (this.tagsList.length === 0) this.filteredCardList = this.CardList;
    else {
      this.filteredCardList = this.CardList.filter((card) =>
        card.tag.some((t) => this.tagsList.includes(t))
      );
    }
  }
  */

  removeTags(tag: String) {}

  viewReview(id: number) {
    this.router.navigate(['review-details', { id: id }]);
  }

  async loadReviews() {
    try {
      this.CardList = await this.reviewQueryService.getAllReviews();
      this.filteredCardList = this.CardList;
    } catch (error) {
      console.log('error while loading reviews');
    }
  }
}
