import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonSelectOption,
  IonButton,
  IonSelect,
  IonCard,
  IonButtons,
  IonBackButton,
  IonIcon,
  IonText,
} from '@ionic/angular/standalone';
import { MediaSearchService } from 'src/app/mediaupload/media-search.service';
import { EdgefunctionUploadService } from 'src/app/mediaupload/edgefunction-upload.service';
import { ModalController } from '@ionic/angular';
import { Medium } from 'src/app/types';

@Component({
  selector: 'app-pick-offered-medium',
  templateUrl: './pick-offered-medium.component.html',
  styleUrls: ['./pick-offered-medium.component.scss'],
  imports: [
    IonText,
    IonIcon,
    IonButtons,
    IonCard,
    IonButton,
    IonInput,
    IonLabel,
    IonItem,
    IonContent,
    IonHeader,
    IonToolbar,
    IonSelectOption,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonSelect,
  ],
  providers: [ModalController],
})
export class PickOfferedMediumComponent implements OnInit {
  offeredMedium = {
    id: '',
    title: '',
    picurl: '',
    mediatype: '',
    releasedate: '',
    genre: '',
    description: '',
    author: '',
  };
  form: FormGroup;
  @ViewChild('typeSelect') typeSelect!: IonSelect;
  @ViewChild('imageInput') imageInput!: ElementRef<HTMLInputElement>;

  imagePreview: string | null =
    'https://th.bing.com/th/id/R.b2ce5903728e7722f15202afa1bc120e?rik=3Vr%2bHCDLWTjK7g&pid=ImgRaw&r=0';

  constructor(
    private fb: FormBuilder,
    private mediaSearch: MediaSearchService,
    private edgeMovieApi: EdgefunctionUploadService,
    private modalController: ModalController
  ) {
    this.form = this.fb.group({
      image: [''],
      type: ['', Validators.required],
      title: ['', Validators.required],
      author: ['', Validators.required],
      year: ['', Validators.required],
      tags: ['', Validators.required],
    });
  }
  nextStep() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Zeigt die Fehler
      return;
    }
    this.offeredMedium.author = this.form.get('author')?.value || '';
    this.offeredMedium.title = this.form.get('title')?.value || '';
    this.offeredMedium.mediatype = this.form.get('type')?.value || '';
    this.offeredMedium.releasedate = this.form.get('year')?.value || '';
    this.offeredMedium.genre = this.form.get('tags')?.value || '';
    this.offeredMedium.description = this.form.get('description')?.value || '';
    this.offeredMedium.picurl = this.imagePreview || '';
    this.modalController.dismiss({
      medium: this.offeredMedium,
    });
  }

  openTypeSelect() {
    this.typeSelect.open();
  }

  focusInput(input: IonInput) {
    input.setFocus();
  }

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
        this.form.get('image')?.setValue(file); // oder reader.result, je nach Bedarf
      };
      reader.readAsDataURL(file);
    }
  }

  async onSearchTitle() {
    const title = this.form.get('title')?.value;
    const type = this.form.get('type')?.value?.toLowerCase();

    if (!title || !type) return;

    if (type === 'film' || type === 'serie') {
      const apiType = type === 'film' ? 'movie' : 'series';
      (await this.edgeMovieApi.searchMedia(title, apiType)).subscribe(
        (data) => {
          if (data && data.response !== 'False') {
            const imageUrl = data.Poster || null;
            this.imagePreview = imageUrl;
            this.offeredMedium.description = data.Plot;
            this.form.patchValue({
              title: data.Title,
              author: data.Writer,
              year: data.Year,
              tags: data.Genre,
              image: imageUrl,
            });
          } else {
            console.log('nichts gefunden');
          }
          console.log(data);
        }
      );
    } else if (type === 'buch') {
      this.mediaSearch.searchBook(title).subscribe((response) => {
        const item = response.items?.[0];
        if (item) {
          const info = item.volumeInfo;
          console.log(info);
          const imageUrl =
            info.imageLinks?.thumbnail ||
            info.imageLinks?.smallThumbnail ||
            null;
          this.imagePreview = imageUrl;
          this.offeredMedium.description = info.description;
          this.form.patchValue({
            title: info.title || '',
            author: (info.authors && info.authors.join(', ')) || '',
            year: info.publishedDate || '',
            tags: (info.categories && info.categories.join(', ')) || '',
            image: imageUrl,
          });
        } else {
          console.log('Kein Buch gefunden');
        }
      });
    }
  }
  goBack() {
    this.modalController.dismiss({
      medium: null,
    });
  }

  ngOnInit() {}
}
