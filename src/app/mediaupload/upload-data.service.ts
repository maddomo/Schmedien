import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})

/*
 * Fügt alle Informationen der verschiedenen Uploadseiten zusammen
 */
export class UploadDataService {
  public formData: any = {};
  form1: FormGroup;
  form2: FormGroup;
  form3: FormGroup;
  form4: FormGroup;

  imagePreview: string | null =
    'https://th.bing.com/th/id/R.b2ce5903728e7722f15202afa1bc120e?rik=3Vr%2bHCDLWTjK7g&pid=ImgRaw&r=0';

  constructor(private fb: FormBuilder) {
    this.form1 = this.fb.group({
      type: ['', Validators.required],
    });

    this.form2 = this.fb.group({
      title: ['', Validators.required],
    });

    this.form3 = this.fb.group({
      image: [''],
      author: ['', Validators.required],
      year: ['', Validators.required],
      tags: ['', Validators.required],
      description: ['', Validators.required],
    });

    this.form4 = this.fb.group({
      rating: ['', Validators.required],
      ratingStars: [
        '',
        [Validators.required, Validators.min(0), Validators.max(5)],
      ],
    });
  }

  setData(step: string, data: any) {
    this.formData[step] = data;
  }

  getAllData() {
    return this.formData;
  }

  reset() {
    this.formData = {};
  }

  resetAll() {
    this.form1.reset();
    this.form2.reset();
    this.form3.reset();
    this.form4.reset();
    this.formData = {};
    this.imagePreview =
      'https://th.bing.com/th/id/R.b2ce5903728e7722f15202afa1bc120e?rik=3Vr%2bHCDLWTjK7g&pid=ImgRaw&r=0';
  }
}
