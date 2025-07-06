import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UploadDataService } from '../upload-data.service';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonLabel,
  IonItem,
  IonText,
  IonFooter,
  IonButton,
  IonTextarea,
  IonInput,
  IonButtons,
  IonIcon,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-media-details-upload',
  templateUrl: './media-details-upload.page.html',
  styleUrls: ['./media-details-upload.page.scss'],
  standalone: true,
  imports: [
    IonIcon,
    IonButtons,
    IonButton,
    IonFooter,
    IonText,
    IonItem,
    IonLabel,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonTextarea,
    IonInput,
  ],
})

/*
 * Upload-Seite um die Detils eines Medium einzutragen, falls das Buch in keiner DB is.
 */
export class MediaDetailsUploadPage implements OnInit {
  @ViewChild('titleInput', { static: false }) titleInput!: IonInput;
  form: FormGroup;
  constructor(
    private router: Router,
    private dataService: UploadDataService,
    private location: Location
  ) {
    this.form = this.dataService.form3;
  }

  ngOnInit() {}

  ionViewWillEnter() {
    this.focusInput();
  }
  goBack() {
    this.location.back();
  }

  next() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Zeigt die Fehler
      return;
    }
    this.dataService.setData('description', this.form.value.description);
    this.dataService.setData('tags', this.form.value.tags);
    this.dataService.setData('year', this.form.value.year);
    this.dataService.setData('author', this.form.value.author);
    this.dataService.setData(
      'image',
      'https://th.bing.com/th/id/R.b2ce5903728e7722f15202afa1bc120e?rik=3Vr%2bHCDLWTjK7g&pid=ImgRaw&r=0'
    );
    this.router.navigate(['/upload-step2']);
    console.log(this.form);
  }

  focusInput() {
    setTimeout(() => {
      this.titleInput.setFocus();
    }, 100); // kleine Verzögerung empfohlen
  }
}
