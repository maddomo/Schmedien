import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormBuilder, FormGroup, ReactiveFormsModule  } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonSelectOption, IonButton, IonSelect, IonCard, IonButtons, IonBackButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { UploadDataService } from '../upload-data.service';

@Component({
  selector: 'app-upload-step1',
  templateUrl: './upload-step1.page.html',
  styleUrls: ['./upload-step1.page.scss'],
  standalone: true,
  imports: [ IonBackButton, IonButtons, IonCard, IonButton, IonInput, IonLabel, IonItem, IonContent, IonHeader, IonTitle, IonToolbar, IonSelectOption, CommonModule, FormsModule, ReactiveFormsModule, IonSelect]
})
export class UploadStep1Page implements OnInit {

  form: FormGroup;
  @ViewChild('typeSelect') typeSelect!: IonSelect;
  @ViewChild('imageInput') imageInput!: ElementRef<HTMLInputElement>;

  imagePreview: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private dataService: UploadDataService
  ) {
    this.form = this.fb.group({
      image: [""],
      type: [""],
      title: [""],
      author: [""],
      year: [""],
      tags: [""]
    });
   }

  ngOnInit() {
  }

  nextStep() {
    this.dataService.setData("step1", this.form.value);
    this.router.navigate(["upload-step2"]);
  }

  uploadImage(){
    console.log("not implemented yet")
  }

  openTypeSelect() {
    this.typeSelect.open();
}

focusInput(input: IonInput) {
  input.setFocus();
}

triggerImageInput() {
  this.imageInput.nativeElement.click();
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

}
