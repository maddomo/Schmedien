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
  IonTitle,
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
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { UploadDataService } from '../upload-data.service';
import { MediaSearchService } from '../media-search.service';
import { EdgefunctionUploadService } from '../edgefunction-upload.service';
import { AuthService } from 'src/app/supabase/auth.service';

@Component({
  selector: 'app-upload-step1',
  templateUrl: './upload-step1.page.html',
  styleUrls: ['./upload-step1.page.scss'],
  standalone: true,
  imports: [
    IonText,
    IonIcon,
    IonBackButton,
    IonButtons,
    IonCard,
    IonButton,
    IonInput,
    IonLabel,
    IonItem,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonSelectOption,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonSelect,
  ],
})
export class UploadStep1Page implements OnInit {
  form: FormGroup;
  @ViewChild('typeSelect') typeSelect!: IonSelect;
  @ViewChild('imageInput') imageInput!: ElementRef<HTMLInputElement>;

  imagePreview: string | null =
    'https://th.bing.com/th/id/R.b2ce5903728e7722f15202afa1bc120e?rik=3Vr%2bHCDLWTjK7g&pid=ImgRaw&r=0';

  session: any = null;
  private sessionSubscription!: Subscription;
  isSignedin: boolean = false;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private dataService: UploadDataService,
    private mediaSearch: MediaSearchService,
    private edgeMovieApi: EdgefunctionUploadService,
    private authService: AuthService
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
      console.error('Fehler beim Laden des Benutzers:', err);
    }
  }

  async loadUserData() {
    this.session = await this.authService.getUser();
  }

  clearUserData() {
    this.session = null;
  }

  nextStep() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Zeigt die Fehler
      return;
    }
    this.dataService.setData('step1', this.form.value);
    this.router.navigate(['upload-step2']);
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
            this.dataService.setData('description', data.Plot);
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
          this.dataService.setData('description', info.description || '');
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

  goToLogin() {
    this.router.navigate(['signup']);
  }
}
