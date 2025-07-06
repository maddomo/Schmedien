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
} from '@ionic/angular/standalone';
import { FilterService } from '../filter.service';
import { ModalController } from '@ionic/angular';

/**
 * TagsPickerPage-Komponente
 *
 * Diese Komponente wird im Dashboard verwendet, um die Inhalte anhand von Tags zu filtern.
 * Der Benutzer hat die Möglichkeit, spezifische Tags auszuwählen, die entweder Büchern
 * oder Filmen & Serien zugeordnet sind.
 *
 * Die Auswahl erfolgt über eine modale Ansicht (ModalController), die bei Bestätigung
 * die gewählten Tags an die aufrufende Komponente zurückgibt.
 */

@Component({
  selector: 'app-tags-picker',
  templateUrl: './tags-picker.page.html',
  styleUrls: ['./tags-picker.page.scss'],
  standalone: true,
  imports: [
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
  genresVisible = false;
  #filterSearchBar: IonSearchbar | undefined;
  filteredTagsList: string[] = [];
  tagsList: string[] = [];
  tagsSelectionList: string[] = [];
  selectedTypes: Set<string> = new Set();
  showAllTags = false;
  visibleTags: string[] = [];

  @ViewChild('filterSearchBar', { static: false }) filterSearchBar!:
    | IonSearchbar
    | undefined;
  constructor(
    private modalController: ModalController,
    private filterService: FilterService
  ) {}

  async ngOnInit() {
    const allTags = await this.filterService.findAll();
    this.tagsList = [...new Set(allTags)]
      .filter((tag) => tag && tag.trim() !== '{}')
      .sort((a, b) => a.localeCompare(b));
    this.filteredTagsList = [...this.tagsList];
    this.updateVisibleTags();
  }

  toggleSearchbar() {
    this.filterSearchVisible = !this.filterSearchVisible;
    setTimeout(() => {
      this.filterSearchBar?.setFocus();
    }, 100);
  }
  /** Schließt das Modal und gibt die ausgewählten Tags an die aufrufende Komponente zurück */
  public dismissWithModule() {
    const tags: string[] = this.selectionReturn();
    const types: string[] = Array.from(this.selectedTypes);
    this.modalController.dismiss({ tags, types });
  }

  /** Schließt das Modal, ohne Daten zurückzugeben (z. B. bei Abbruch) */

  public goBack() {
    this.modalController.dismiss();
  }
  /**
   * Führt eine Filterung der Tags basierend auf der Benutzereingabe durch.
   * Diese Methode wird aufgerufen, wenn der Benutzer etwas in die Suchleiste eingibt.
   *
   * @param event - Das Eingabeereignis aus der Suchleiste.
   */

  async doFilterSearch(event: any) {
    const query = (event.target.value || '').toLowerCase().trim();

    const allTags = await this.filterService.findAll();

    if (!query) {
      this.filteredTagsList = allTags;
      this.updateVisibleTags();
      return;
    }

    this.filteredTagsList = allTags.filter((tag) =>
      tag.toLowerCase().includes(query)
    );
    this.updateVisibleTags();
  }

  cancelFilterSearch() {
    this.modalController.dismiss(null);
  }
  async resetFilterSearch() {
    const allTags = await this.filterService.findAll();

    if (this.filteredTagsList.length === allTags.length) {
      this.modalController.dismiss(null);
    } else {
      this.filteredTagsList = allTags;
      this.updateVisibleTags();
    }
  }
  selection(tag: string) {
    const index = this.tagsSelectionList.indexOf(tag);

    if (index === -1) {
      this.tagsSelectionList.push(tag);
    } else {
      this.tagsSelectionList.splice(index, 1);
    }
  }

  /**
   * Die Methode `selectionReturn()` gibt die aktuell ausgewählten Tags zurück.
   */
  selectionReturn(): string[] {
    return this.tagsSelectionList;
  }

  /**
   * Filtert die angezeigten Tags je nach ausgewähltem Medientyp (Buch oder Film/Serie).
   *
   * @param i - Der ausgewählte Typ:
   *            0 steht für "Buch",
   *            1 steht für "Film & Serie".
   *
   * - Die Methode merkt sich die Auswahl im Set `selectedTypes`.
   * - Wenn keine oder beide Typen ausgewählt sind, werden alle Tags angezeigt.
   * - Ist nur "Film & Serie" (1) ausgewählt, werden entsprechende Tags angezeigt.
   * - In allen anderen Fällen (nur Buch) werden nur Buch-Tags angezeigt.
   */
  async tagFilterByType(i: string) {
    if (this.selectedTypes.has(i)) {
      this.selectedTypes.delete(i);
    } else {
      this.selectedTypes.add(i);
    }

    if (this.selectedTypes.size === 0) {
      this.genresVisible = false;
      const allTags = await this.filterService.findAll();
      this.filteredTagsList = [...new Set(allTags)]
        .filter((tag) => tag && tag.trim() !== '{}')
        .sort((a, b) => a.localeCompare(b));
      this.updateVisibleTags();
      return;
    }

    this.genresVisible = true;

    let allTags: string[] = [];

    if (this.selectedTypes.has('Buch')) {
      const bookTags = await this.filterService.findBookTags();
      allTags.push(...bookTags);
    }

    if (this.selectedTypes.has('Film')) {
      const movieTags = await this.filterService.findMovieTags();
      allTags.push(...movieTags);
    }

    if (this.selectedTypes.has('Serie')) {
      const seriesTags = await this.filterService.findSeriesTags();
      allTags.push(...seriesTags);
    }

    this.filteredTagsList = [...new Set(allTags)]
      .filter((tag) => tag && tag.trim() !== '{}')
      .sort((a, b) => a.localeCompare(b));
    this.updateVisibleTags();
  }

  toggleShowAllTags() {
    this.showAllTags = !this.showAllTags;
    this.updateVisibleTags();
  }

  updateVisibleTags() {
    this.visibleTags = this.showAllTags
      ? this.filteredTagsList
      : this.filteredTagsList.slice(0, 10);
  }
}
