import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonIcon,
  IonButton,
  IonButtons,
  IonBackButton,
  IonLabel,
  IonInput,
  IonGrid,
  IonRow,
  IonToast,
} from '@ionic/angular/standalone';
import { AuthService } from 'src/app/supabase/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usersettings',
  templateUrl: './usersettings.page.html',
  styleUrls: ['./usersettings.page.scss'],
  standalone: true,
  imports: [
    IonToast,
    IonRow,
    IonGrid,
    IonInput,
    IonLabel,
    IonBackButton,
    IonButtons,
    IonButton,
    IonIcon,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class UsersettingsPage implements OnInit {
  username: string = '';
  firstname: string = '';
  lastname: string = '';
  email: string = '';
  isToastOpen: boolean = false;
  toastMessage: string = '';
  constructor(private authService: AuthService, private router: Router) {
    this.authService
      .getUser()
      .then((user) => {
        console.log('User:', user);
        if (!user) {
          // If a client still somehow manages to navigate here without being logged in, redirect them to the signup page.
          this.router.navigate(['/signup']);
          return;
        }
        this.username = user.user_metadata['username'] || '';
        this.firstname = user.user_metadata['firstname'] || '';
        this.lastname = user.user_metadata['lastname'] || '';
        this.email = user.email || '';
      })
      .catch((error) => {
        // Handle error if user fetching fails
        console.error('Error fetching user:', error);
      });
  }

  changePersonalData() {
    this.authService
      .changePersonalData(this.username, this.firstname, this.lastname)
      .then((resp) => {
        if (!resp.data.user) {
          this.toastMessage = 'Fehler beim Aktualisieren der Daten';
          this.setOpen(true);
          return;
        }
        console.log(resp);
        this.toastMessage = 'Persönliche Daten geändert!';
        this.setOpen(true);
      })
      .catch(() => {
        this.toastMessage = 'Ein unerwarteter Fehler ist aufgetreten';
        this.setOpen(true);
      });
  }
  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }
  ngOnInit() {}
}
