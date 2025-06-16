import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class UploadDataService {
  private formData: any = {};
  form1: FormGroup;
  form2: FormGroup;

  imagePreview: string | null =
    'https://th.bing.com/th/id/R.b2ce5903728e7722f15202afa1bc120e?rik=3Vr%2bHCDLWTjK7g&pid=ImgRaw&r=0';

  constructor(private fb: FormBuilder) {
    this.form1 = this.fb.group({
      image: [''],
      type: ['', Validators.required],
      title: ['', Validators.required],
      author: ['', Validators.required],
      year: ['', Validators.required],
      tags: ['', Validators.required],
    });

    this.form2 = this.fb.group({
      rating: ['', Validators.required],
      ratingStars: [
        '',
        [Validators.required, Validators.min(0), Validators.max(5)],
      ],
      description: ['', Validators.required],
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
    this.imagePreview =
      'https://th.bing.com/th/id/R.b2ce5903728e7722f15202afa1bc120e?rik=3Vr%2bHCDLWTjK7g&pid=ImgRaw&r=0';
  }
}
