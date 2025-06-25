import { Component, OnInit } from '@angular/core';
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
  ModalController,
  IonItem,
  IonLabel,
  IonText,
  IonInput,
  IonButton,
  IonSelect,
  IonSelectOption,
  IonButtons,
  IonIcon,
} from '@ionic/angular/standalone';
import { PickOfferedMediumComponent } from './pick-offered-medium/pick-offered-medium.component';
import { PickDesiredMediaComponent } from './pick-desired-media/pick-desired-media.component';
import { EdgefunctionUploadService } from 'src/app/mediaupload/edgefunction-upload.service';
import type { OfferData } from 'src/app/types';

@Component({
  selector: 'app-offer-upload',
  templateUrl: './offer-upload.page.html',
  styleUrls: ['./offer-upload.page.scss'],
  standalone: true,
  imports: [
    IonIcon,
    IonButtons,
    IonButton,
    IonInput,
    IonText,
    IonLabel,
    IonItem,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonSelect,
    IonSelectOption,
  ],
})
export class OfferUploadPage implements OnInit {
  form: FormGroup;
  desiredMediaList: string[] = [];

  constructor(
    private fb: FormBuilder,
    private modalController: ModalController,
    private edgefunctionUploadService: EdgefunctionUploadService
  ) {
    this.form = this.fb.group({
      medium: ['', Validators.required],
      state: ['', Validators.required],
    });
  }

  ngOnInit() {}

  async openOfferedMediumModal() {
    const modal = await this.modalController.create({
      component: PickOfferedMediumComponent,
    });
    await modal.present();

    const { data } = await modal.onWillDismiss();
    console.log('Modal dismissed with data:', data);
    if (data && data.medium) {
      this.form.patchValue({ medium: data.medium });
    }
  }

  async openDesiredMediaModal() {
    console.log('Not implemented yet');
    // const modal = await this.modalController.create({
    //   component: PickDesiredMediaComponent,
    // });
    // await modal.present();

    // const { data } = await modal.onWillDismiss();
    // if (data && data.desiredMedia) {
    //   this.desiredMediaList = data.desiredMedia;
    // }
  }

  submitForm() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formData = {
      medium: this.form.get('medium')?.value,
      state: this.form.get('state')?.value,
      desiredMediaId: this.desiredMediaList,
    };

    console.log('Form Data:', formData);
    this.edgefunctionUploadService
      .offerUpload(formData as OfferData)
      .then((response) => {
        console.log('Offer uploaded successfully:', response);
        this.modalController.dismiss({
          uploaded: true,
        });
      })
      .catch((error) => {
        console.error('Error uploading offer:', error);
        // USE TOAST TO DISPLAY ERROR
      });
  }
  goBack() {
    this.modalController.dismiss({
      uploaded: false,
    });
  }
}
