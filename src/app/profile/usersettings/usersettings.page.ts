// Diese Seite ermöglicht es dem Nutzer, persönliche Daten, Passwort, E-Mail und Profilbild zu verwalten.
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
  IonInput,
  IonGrid,
  IonRow,
  IonToast,
  IonModal,
  IonText,
  IonInputPasswordToggle,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular/standalone';
import { AuthService } from 'src/app/supabase/auth.service';
import { Router } from '@angular/router';
import { Camera, CameraResultType, Photo } from '@capacitor/camera';
import { ImageService } from 'src/app/supabase/image.service';
@Component({
  selector: 'app-usersettings',
  templateUrl: './usersettings.page.html',
  styleUrls: ['./usersettings.page.scss'],
  standalone: true,
  imports: [
    IonRefresherContent,
    IonRefresher,
    IonText,
    IonModal,
    IonToast,
    IonRow,
    IonGrid,
    IonInput,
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
    IonInputPasswordToggle,
  ],
})
export class UsersettingsPage implements OnInit {
  userId: string = '';
  username: string = '';
  firstname: string = '';
  lastname: string = '';
  email: string = '';
  newEmail: string = '';
  password: string = '';
  passwordConfirm: string = '';
  errors = new Map<string, string>();
  isToastOpen: boolean = false;
  toastMessage: string = '';
  imageToUpload: string | undefined;
  profileImageUrl: string | undefined;
  constructor(
    private authService: AuthService,
    private router: Router,
    private imageService: ImageService
  ) {
    this.loadUserData();
  }
  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }
  changePersonalData() {
    // Vorherige Fehler löschen
    this.errors.clear();
    // Prüfen, ob der Nutzername leer ist
    if (!this.username.trim()) {
      this.errors.set('usernameEmpty', 'Der Nutzername darf nicht leer sein');
    }
    // Wenn keine Fehler vorhanden sind, mit der Aktualisierung der Daten fortfahren
    if (this.errors.size === 0) {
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
  }

  changePassword() {
    // Vorherige Fehler löschen
    this.errors.clear();
    // Prügen, ob das Passwort zu kurz ist
    if (this.password.length < 8) {
      this.errors.set(
        'passwordTooShort',
        'Das Passwort muss min. 8 Zeichen lang sein'
      );
    }

    // Prüfen, ob die Passwörter übereinstimmen
    if (this.password !== this.passwordConfirm) {
      this.errors.set(
        'passwordNotMatching',
        'Die Passwörter stimmen nicht überein'
      );
    }
    // Wenn keine Fehler vorhanden sind, mit der Aktualisierung des Passworts fortfahren
    if (this.errors.size === 0) {
      this.authService
        .changePassword(this.password)
        .then((resp) => {
          if (!resp.data.user) {
            this.toastMessage = 'Fehler beim Ändern des Passworts';
            this.setOpen(true);
            return;
          }
          console.log(resp);
          this.toastMessage = 'Passwort erfolgreich geändert!';
          this.setOpen(true);
        })
        .catch(() => {
          this.toastMessage = 'Ein unerwarteter Fehler ist aufgetreten';
          this.setOpen(true);
        });
    }
  }
  changeEmail() {
    // Vorherige Fehler löschen
    this.errors.clear();
    // Prüfen, ob die neue E-Mail-Adresse leer ist oder ungültig ist
    if (!this.newEmail.trim()) {
      this.errors.set('email', 'Die E-Mail-Adresse darf nicht leer sein');
    } else if (!this.newEmail.includes('@')) {
      this.errors.set('email', 'Die E-Mail-Adresse ist ungültig');
    }
    if (this.newEmail === this.email) {
      this.errors.set('email', 'Die E-Mail-Adresse ist bereits aktuell');
    }
    // Wenn keine Fehler vorhanden sind, mit der Aktualisierung der E-Mail-Adresse fortfahren
    if (this.errors.size === 0) {
      this.authService
        .changeEmail(this.email)
        .then((resp) => {
          if (resp.error) {
            this.toastMessage = 'Fehler beim Ändern der E-Mail-Adresse';
            this.setOpen(true);
            return;
          }
          console.log(resp);
          this.toastMessage =
            'Anfrage zum Ändern der E-Mail-Adresse gesendet! Prüfen Sie Ihre Postfächer.';
          this.setOpen(true);
        })
        .catch(() => {
          this.toastMessage = 'Ein unerwarteter Fehler ist aufgetreten';
          this.setOpen(true);
        });
    }
  }
  async takePicture() {
    await Camera.getPhoto({
      quality: 90,
      allowEditing: true,
      resultType: CameraResultType.Base64,
    }).then((image) => {
      if (image && image.base64String) {
        this.imageToUpload = image.base64String;
      }
    });
  }
  uploadImage() {
    if (this.imageToUpload) {
      this.imageService
        .uploadImage(this.userId, this.imageToUpload)
        .then((response) => {
          if (response.error) {
            this.toastMessage = 'Fehler beim Hochladen des Bildes';
            this.setOpen(true);
            return;
          }
          this.toastMessage = 'Profilbild erfolgreich hochgeladen!';
          this.setOpen(true);
          // Die aktualisierte Bild-URL abrufen und ein Aktualisieren erzwingen
          this.imageService.getImageUrl(this.userId).then((url) => {
            this.profileImageUrl = `${url}?t=${new Date().getTime()}`; // Einen Zeitstempel anhängen, um ein Aktualisieren zu erzwingen
          });
          setTimeout(() => {
            // Bild nach dem Hochladen zurücksetzen
            this.imageToUpload = undefined;
          }, 500);
        });
    }
  }

  async loadUserData() {
    try {
      const user = await this.authService.getUser();
      if (!user) {
        this.router.navigate(['/signup']);
        return;
      }

      this.userId = user.id;
      this.username = user.user_metadata['username'] || '';
      this.firstname = user.user_metadata['firstname'] || '';
      this.lastname = user.user_metadata['lastname'] || '';
      this.email = user.email || '';

      const url = await this.imageService.getImageUrl(this.userId);
      this.profileImageUrl = url;
    } catch (error) {
      this.toastMessage = 'Fehler beim Laden der Benutzerdaten';
      this.setOpen(true);
    }
  }
  async doRefresh(event: any) {
    const minTime = this.delay(1000);
    const maxTime = new Promise((resolve) => setTimeout(resolve, 5000));

    try {
      const load = this.loadUserData();

      await Promise.race([Promise.all([load, minTime]), maxTime]);
    } catch (error) {
      console.error('Fehler beim Aktualisieren der Reviews:', error);
    } finally {
      event.target.complete();
    }
  }
  delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  ngOnInit() {}
}
