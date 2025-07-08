import { Component, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { NavbarComponent } from './components/navbar/navbar.component';
import { Platform } from '@ionic/angular';
import { Keyboard } from '@capacitor/keyboard';
import { Router } from '@angular/router';
import { AuthService } from './supabase/auth.service';

import {
  add,
  trash,
  share,
  search,
  home,
  homeOutline,
  person,
  personOutline,
  addCircle,
  addCircleOutline,
  people,
  peopleOutline,
  list,
  listOutline,
  star,
  starOutline,
  filterOutline,
  searchOutline,
  arrowForward,
  closeCircleOutline,
  swapVerticalOutline,
  pencil,
  shareSocialOutline,
  checkbox,
  squareOutline,
  arrowBack,
  swapHorizontal,
  swapHorizontalOutline,
  pencilSharp,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, NavbarComponent],
})
export class AppComponent implements OnInit {
  constructor(
    private platform: Platform,
    private router: Router,
    private authService: AuthService
  ) {
    this.platform.ready().then(() => {
      Keyboard.setScroll({ isDisabled: true });
    });

    addIcons({
      add,
      trash,
      share,
      search,
      home,
      homeOutline,
      person,
      personOutline,
      addCircle,
      addCircleOutline,
      people,
      peopleOutline,
      list,
      listOutline,
      starOutline,
      star,
      filterOutline,
      searchOutline,
      arrowForward,
      closeCircleOutline,
      swapVerticalOutline,
      pencil,
      shareSocialOutline,
      checkbox,
      squareOutline,
      arrowBack,
      swapHorizontal,
      swapHorizontalOutline,
      pencilSharp,
    });
  }
  async ngOnInit(): Promise<void> {
    const session = await this.authService.session();

    if (!session.data.session) {
      console.log('Du bist nicht engeloggt!');
      this.router.navigate(['/landingpage']);
    } else {
      this.router.navigate(['/dashboard-list']);
    }
  }
}
