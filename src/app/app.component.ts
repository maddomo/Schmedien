import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { NavbarComponent } from './components/navbar/navbar.component';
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
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, NavbarComponent],
})
export class AppComponent {
  constructor() {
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
    });
  }
}
