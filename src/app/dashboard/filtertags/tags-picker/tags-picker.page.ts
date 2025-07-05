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
  #filterSearchBar: IonSearchbar | undefined;
  filteredTagsList: String[] = [];
  tagsList: String[] = [];
  tagsSelectionList: String[] = [];
  selectedTypes: Set<number> = new Set();

  @ViewChild('filterSearchBar', { static: false }) filterSearchBar!:
    | IonSearchbar
    | undefined;
  constructor(
    private modalController: ModalController,
    private filterService: FilterService
  ) {}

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
  /** Schließt das Modal und gibt die ausgewählten Tags an die aufrufende Komponente zurück */
  public dismissWithModule() {
    const tags: String[] = this.selectionReturn();
    this.modalController.dismiss(tags);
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

  /**
   * Mit der Methode `selection(tag)` kann der Benutzer Tags auswählen oder abwählen.
   * Ausgewählte Tags werden in der Liste `tagsSelectionList` gespeichert.
   */
  selection(tag: String) {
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
  selectionReturn(): String[] {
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
