import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UploadDataService } from '../upload-data.service';
import { MediaSearchService } from '../media-search.service';
import { EdgefunctionUploadService } from '../edgefunction-upload.service';
import { Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonFooter,
  IonButton,
  IonItem,
  IonLabel,
  IonInput,
  IonText,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-search-media',
  templateUrl: './search-media.page.html',
  styleUrls: ['./search-media.page.scss'],
  standalone: true,
  imports: [
    IonText,
    IonLabel,
    IonItem,
    IonButton,
    IonFooter,
    ReactiveFormsModule,
    IonBackButton,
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
export class SearchMediaPage implements OnInit {
  @ViewChild('titleInput', { static: false }) titleInput!: IonInput;
  form: FormGroup;
  type: string = '';
  route: string = '';

  constructor(
    private router: Router,
    private dataService: UploadDataService,
    private mediaSearch: MediaSearchService,
    private edgeMovieApi: EdgefunctionUploadService
  ) {
    this.form = this.dataService.form2;
  }

  ngOnInit() {}

  ionViewWillEnter() {
    this.focusInput();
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

  next() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Zeigt die Fehler
      return;
    }

    this.dataService.setData('title', this.form.value.title);

    this.onSearchTitle();
  }
}
