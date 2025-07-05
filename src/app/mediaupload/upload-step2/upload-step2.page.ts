import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { EdgefunctionUploadService } from '../edgefunction-upload.service';
import { FormsModule, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonButton,
  IonTextarea,
  IonCard,
  IonIcon,
  IonButtons,
  IonText,
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { UploadDataService } from '../upload-data.service';
@Component({
  selector: 'app-upload-step2',
  templateUrl: './upload-step2.page.html',
  styleUrls: ['./upload-step2.page.scss'],
  standalone: true,
  imports: [
    IonText,
    IonButtons,
    IonIcon,
    IonCard,
    IonButton,
    IonLabel,
    IonItem,
    IonContent,
    IonHeader,
    ReactiveFormsModule,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonTextarea,
  ],
})
export class UploadStep2Page implements OnInit {
  form: FormGroup;

  typestep: string = '';
  description: string = '';
  tags: string = '';
  author: string = '';
  year: string = '';
  image: string = '';
  title: string = '';

  rating = 0;
  stars = [1, 2, 3, 4, 5];

  constructor(
    private router: Router,
    private dataService: UploadDataService,
    private edgeFunctionUploadService: EdgefunctionUploadService,
    private location: Location
  ) {
    this.form = this.dataService.form4;
  }

  ngOnInit() {}

  ionViewWillEnter() {
    this.typestep = this.dataService.getAllData().typestep || {};
    this.description = this.dataService.getAllData().description || {};
    this.author = this.dataService.getAllData().author || {};
    this.tags = this.dataService.getAllData().tags || {};
    this.year = this.dataService.getAllData().year || {};
    this.image = this.dataService.getAllData().image || {};
    this.title = this.dataService.getAllData().title || {};
  }

  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Zeigt die Fehler
      return;
    }

    const mediaData = {
      title: this.title,
      author: this.author,
      type: this.typestep,
      releasedate: this.year,
      genre: this.tags,
      description: this.description,
      rating: this.form.value.rating,
      ratingStars: this.form.value.ratingStars,
      image: this.image,
    };

    try {
      console.log(mediaData);
      await this.edgeFunctionUploadService.mediaUpload(mediaData);
      console.log('Upload Erfolgreich');
      this.dataService.resetAll();
      this.rating = 0;
      this.router.navigate(['/']);
    } catch (error) {
      console.error('Fehler beim Hoclasem', error);
    }
  }

  goBack() {
    this.form.get('rating')?.reset();
    this.form.get('ratingStars')?.reset();
    this.location.back();
  }

  setRating(value: number) {
    this.rating = value;
    this.form.get('ratingStars')?.setValue(value); // speichert in deinem FormGroup
  }
}
