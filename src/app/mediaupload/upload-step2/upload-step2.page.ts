import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaUploadQueryService } from 'src/app/supabase/database-queries/media-upload-query.service';
import {
  FormsModule,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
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
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { UploadDataService } from '../upload-data.service';
@Component({
  selector: 'app-upload-step2',
  templateUrl: './upload-step2.page.html',
  styleUrls: ['./upload-step2.page.scss'],
  standalone: true,
  imports: [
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
    private mediaUploadQueryService: MediaUploadQueryService

  ) {
    this.step1Data = this.dataService.getAllData().step1 || {};
    this.form = this.fb.group({
      rating: [''],
      ratingStars: [''],
      description: [''],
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
    const finalData = {
      ...this.step1Data,
      ...this.form.value,
    };
    const title = finalData.title;
    const author = finalData.author;
    const type = finalData.type;
    const releasedate = finalData.year;
    const genre = finalData.tags || finalData.genre;
    const description = this.form.value.description;

    const exists = await this.mediaUploadQueryService.checkMedia(title);

    if (!exists) {
      let authorId = await this.mediaUploadQueryService.getAuthorId(author);
      if (!authorId) {
        await this.mediaUploadQueryService.insertAuthor(author);

        authorId = await this.mediaUploadQueryService.getAuthorId(author);
      }

      await this.mediaUploadQueryService.insertMedia(
        type,
        releasedate,
        title,
        genre,
        description,
        author
      );
      console.log('sollte hochladen');
    }

    await this.mediaUploadQueryService.insertReview(
      title,
      this.form.value.rating,
      this.form.value.ratingStars
    );
  }


  back() {
    this.router.navigate(['upload-step1']);
  }

  setRating(value: number) {
    this.rating = value;
    this.form.get('ratingStars')?.setValue(value); // speichert in deinem FormGroup
  }
}
