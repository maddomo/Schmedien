import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EdgefunctionUploadService } from '../edgefunction-upload.service';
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
  IonButton,
  IonTextarea,
  IonCard,
  IonIcon,
  IonButtons,
  IonBackButton,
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
    IonBackButton,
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
  step1Data: any;
  rating = 0;
  stars = [1, 2, 3, 4, 5];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private dataService: UploadDataService,
    private edgeFunctionUploadService: EdgefunctionUploadService
  ) {
    this.step1Data = this.dataService.getAllData().step1 || {};
    this.form = this.fb.group({
      rating: ['', Validators.required],
      ratingStars: [
        '',
        [Validators.required, Validators.min(0), Validators.max(5)],
      ],
      description: ['', Validators.required],
    });
  }

  ngOnInit() {
    const storedDescription = this.dataService.getAllData()?.description;
    if (storedDescription) {
      this.form.patchValue({
        description: storedDescription,
      });
    }
  }

  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Zeigt die Fehler
      return;
    }

    const finalData = {
      ...this.step1Data,
      ...this.form.value,
    };
    const mediaData = {
      title: finalData.title,
      author: finalData.author,
      type: finalData.type,
      releasedate: finalData.year,
      genre: finalData.tags,
      description: this.form.value.description,
      rating: this.form.value.rating,
      ratingStars: this.form.value.ratingStars,
      image: finalData.image,
    };

    try {
      console.log(mediaData);
      await this.edgeFunctionUploadService.mediaUpload(mediaData);
      console.log('Upload Erfolgreich');
    } catch (error) {
      console.error('Fehler beim Hoclasem', error);
    }
  }

  back() {
    this.router.navigate(['upload-step1']);
  }

  setRating(value: number) {
    this.rating = value;
    this.form.get('ratingStars')?.setValue(value); // speichert in deinem FormGroup
  }
}
