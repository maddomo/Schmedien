import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UploadDataService } from '../upload-data.service';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/supabase/auth.service';
import { Subscription } from 'rxjs';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonItem,
  IonLabel,
  IonButton,
  IonSelectOption,
  IonSelect,
  IonFooter,
  IonText,
  IonCard,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-select-type',
  templateUrl: './select-type.page.html',
  styleUrls: ['./select-type.page.scss'],
  standalone: true,
  imports: [
    IonCard,
    IonText,
    IonFooter,
    IonButton,
    IonLabel,
    IonItem,
    IonSelect,
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonSelectOption,
    ReactiveFormsModule,
  ],
})
export class SelectTypePage implements OnInit {
  @ViewChild('typeSelect') typeSelect!: IonSelect;

  mediaType: string = '';
  form: FormGroup;
  session: any = null;
  private sessionSubscription!: Subscription;
  isSignedin: boolean = false;

  constructor(
    private router: Router,
    private dataService: UploadDataService,
    private authService: AuthService
  ) {
    this.form = this.dataService.form1;
  }

  ngOnInit() {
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

  ionViewWillEnter() {
    console.log(this.dataService.formData);
  }

  openTypeSelect() {
    this.typeSelect.open();
  }

  next() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Zeigt die Fehler
      return;
    }
    this.dataService.setData('typestep', this.form.value.type);
    this.router.navigate(['/search-media'], {
      queryParams: { type: this.form.value.type },
    });
    console.log(this.form);
  }

  goToLogin() {
    this.router.navigate(['signup']);
  }
}
