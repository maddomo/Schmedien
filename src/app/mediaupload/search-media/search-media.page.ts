import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UploadDataService } from '../upload-data.service';
import { MediaSearchService } from '../media-search.service';
import { EdgefunctionUploadService } from '../edgefunction-upload.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  filter,
  switchMap,
} from 'rxjs/operators';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonFooter,
  IonButton,
  IonItem,
  IonLabel,
  IonInput,
  IonText,
  IonList,
  IonIcon,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-search-media',
  templateUrl: './search-media.page.html',
  styleUrls: ['./search-media.page.scss'],
  standalone: true,
  imports: [
    IonIcon,
    IonList,
    IonText,
    IonLabel,
    IonItem,
    IonButton,
    IonFooter,
    ReactiveFormsModule,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonInput,
  ],
})

/*
 * Upload-Seite auf der man das Buch, die Serie oder den Film sucht und auswählt
 */
export class SearchMediaPage implements OnInit {
  @ViewChild('titleInput', { static: false }) titleInput!: IonInput;
  form: FormGroup;
  type: string = '';
  route: string = '';
  suggestions: string[] = [];

  constructor(
    private router: Router,
    private dataService: UploadDataService,
    private mediaSearch: MediaSearchService,
    private edgeMovieApi: EdgefunctionUploadService,
    private location: Location
  ) {
    this.form = this.dataService.form2;
  }

  ngOnInit() {}

  ionViewWillEnter() {
    this.focusInput();
    this.getSuggestions();
  }

  //Bücher, Filme und Serien vorschlagen bei Einabe
  getSuggestions() {
    const type = this.dataService.formData['typestep'];
    if (type === 'Buch') {
      this.form
        .get('title')
        ?.valueChanges.pipe(
          debounceTime(300), // 300ms warten nach dem Tippen
          distinctUntilChanged(),
          filter((value: string) => value.length >= 3),
          switchMap((title) => this.mediaSearch.searchBook(title))
        )
        .subscribe((response) => {
          const items = response.items || [];
          this.suggestions = items.map((item: any) => item.volumeInfo.title);
        });
    } else {
      const apiType = type === 'Film' ? 'movie' : 'series';
      this.form
        .get('title')
        ?.valueChanges.pipe(
          debounceTime(300),
          distinctUntilChanged(),
          filter((val: string) => val.length >= 3),

          switchMap((title) => this.edgeMovieApi.getSuggestions(title, apiType))
        )
        .subscribe((response: any) => {
          if (response.False) {
            this.suggestions = [];
          } else {
            const items = response.Search;
            this.suggestions = items.map((item: any) => item.Title);
          }
        });
    }
  }

  focusInput() {
    setTimeout(() => {
      this.titleInput.setFocus();
    }, 100); // kleine Verzögerung empfohlen
  }

  async onSearchTitle() {
    const title = this.form.get('title')?.value;
    const type = this.dataService.formData['typestep'];

    if (!title || !type) {
      console.log(title + type);
    }

    if (type === 'Film' || type === 'Serie') {
      const apiType = type === 'Film' ? 'movie' : 'series';
      (await this.edgeMovieApi.searchMedia(title, apiType)).subscribe(
        (data) => {
          if (data && data.Response !== 'False') {
            const imageUrl = data.Poster || null;

            this.dataService.setData('description', data.Plot);
            this.dataService.setData('tags', data.genre);
            this.dataService.setData('year', data.Year);
            this.dataService.setData('author', data.Writer);
            this.dataService.setData('image', imageUrl);
            this.form.patchValue({
              title: data.Title,
            });
            this.router.navigate(['/upload-step2'], {
              queryParams: { type: this.form.value.title },
            });
          } else {
            console.log('nichts gefunden');

            this.router.navigate(['/media-details-upload'], {
              queryParams: { type: this.form.value.title },
            });
          }
          console.log(data);
        }
      );
    } else if (type === 'Buch') {
      this.mediaSearch.searchBook(title).subscribe((response) => {
        const item = response.items?.[0];
        if (item) {
          const info = item.volumeInfo;
          console.log(info);
          const imageUrl =
            info.imageLinks?.thumbnail ||
            info.imageLinks?.smallThumbnail ||
            null;

          this.dataService.setData('description', info.description || '');
          this.dataService.setData(
            'tags',
            (info.categories && info.categories.join(', ')) || ''
          );
          this.dataService.setData('year', info.publishedDate || '');
          this.dataService.setData(
            'author',
            (info.authors && info.authors.join(', ')) || ''
          );
          this.dataService.setData('image', imageUrl);
          this.form.patchValue({
            title: info.title || '',
          });

          this.router.navigate(['/upload-step2'], {
            queryParams: { type: this.form.value.title },
          });
        } else {
          console.log('Kein Buch gefunden');
          this.router.navigate(['/media-details-upload'], {
            queryParams: { type: this.form.value.title },
          });
        }
      });
    }
  }

  goBack() {
    this.form.get('title')?.reset();
    this.location.back();
  }

  next() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Zeigt die Fehler
      return;
    }

    this.dataService.setData('title', this.form.value.title);
    this.suggestions = [];
    this.onSearchTitle();
  }

  selectSuggestion(title: string) {
    this.form.patchValue({ title });
    this.suggestions = []; // Vorschläge ausblenden
  }
}
