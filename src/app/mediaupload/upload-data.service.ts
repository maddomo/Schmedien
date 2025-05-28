import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UploadDataService {
  private formData: any = {};

  constructor() {}

  setData(step: string, data: any) {
    this.formData[step] = data;
  }

  getAllData() {
    return this.formData;
  }

  reset() {
    this.formData = {};
  }
}
