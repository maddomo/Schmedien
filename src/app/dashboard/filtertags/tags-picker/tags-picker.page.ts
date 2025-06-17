import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonSearchbar,
  IonButton,
  IonIcon,
  IonTitle,
  IonButtons,
  IonBackButton,
} from '@ionic/angular/standalone';
import { FilterService } from '../filter.service';
import { ModalController } from '@ionic/angular';
import { Platform } from '@ionic/angular';

@Component({
  selector: 'app-tags-picker',
  templateUrl: './tags-picker.page.html',
  styleUrls: ['./tags-picker.page.scss'],
  standalone: true,
  imports: [
    IonBackButton,
    IonButtons,
    IonTitle,
    IonContent,
    IonHeader,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonIcon,
    IonButton,
    IonSearchbar,
  ],
})
export class TagsPickerPage implements OnInit {
  filterSearchVisible = false;
  #filterSearchBar: IonSearchbar | undefined;
  filteredTagsList: String[] = [];
  tagsList: String[] = [];
  tagsSelectionList: String[] = [];
  selectedTypes: Set<number> = new Set();
  isAndroid = false;

  @ViewChild('filterSearchBar', { static: false }) filterSearchBar!:
    | IonSearchbar
    | undefined;
  constructor(
    private modalController: ModalController,
    private filterService: FilterService,
    private platform: Platform
  ) {
    this.isAndroid = this.platform.is('android');
  }

  ngOnInit() {
    this.tagsList = this.filterService.findAll();
    this.filteredTagsList = [...this.tagsList];
  }
  toggleSearchbar() {
    this.filterSearchVisible = !this.filterSearchVisible;
    setTimeout(() => {
      this.filterSearchBar?.setFocus();
    }, 100);
  }
  public dismissWithModule() {
    const tags: String[] = this.selectionReturn();
    this.modalController.dismiss(tags);
  }

  public goBack() {
    this.modalController.dismiss();
  }

  doFilterSearch(event: any) {
    const query = (event.target.value || '').toLowerCase().trim();

    if (!query) {
      this.filteredTagsList = this.filterService.findAll();
      return;
    }

    this.filteredTagsList = this.filterService
      .findAll()
      .filter((tag) => tag.toLowerCase().includes(query));
  }

  cancelFilterSearch() {
    this.modalController.dismiss(null);
  }
  resetFilterSearch() {
    if (this.filteredTagsList.length === this.filterService.findAll().length) {
      this.modalController.dismiss(null);
    } else {
      this.filteredTagsList = this.filterService.findAll();
    }
  }
  selection(tag: String) {
    const index = this.tagsSelectionList.indexOf(tag);

    if (index === -1) {
      this.tagsSelectionList.push(tag);
    } else {
      this.tagsSelectionList.splice(index, 1);
    }
  }
  selectionReturn(): String[] {
    return this.tagsSelectionList;
  }
  tagFilterByType(i: number) {
    if (this.selectedTypes.has(i)) {
      this.selectedTypes.delete(i);
    } else {
      this.selectedTypes.add(i);
    }
    if (this.selectedTypes.size === 0 || this.selectedTypes.size === 2) {
      this.filteredTagsList = this.filterService.findAll();
      return;
    } else if (this.selectedTypes.has(1) && this.selectedTypes.size === 1) {
      this.filteredTagsList = this.filterService.findFilmSeriesTags();
      return;
    } else {
      this.filteredTagsList = this.filterService.findBookTags();
      return;
    }
  }
}
