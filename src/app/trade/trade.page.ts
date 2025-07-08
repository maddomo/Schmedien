import {
  Component,
  OnInit,
  AfterViewInit,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  GestureController,
  IonContent,
  IonTabs,
  IonTabBar,
  IonTabButton,
} from '@ionic/angular/standalone';
import type { GestureDetail } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-trade',
  templateUrl: './trade.page.html',
  styleUrls: ['./trade.page.scss'],
  standalone: true,
  imports: [
    IonTabButton,
    IonTabBar,
    IonTabs,
    IonContent,
    CommonModule,
    FormsModule,
  ],
})
export class TradePage implements OnInit, AfterViewInit {
  @ViewChild(IonContent, { read: ElementRef })
  content!: ElementRef<HTMLIonContentElement>;

  private tabNames = ['trade-list', 'my-requests', 'chat-list'];
  currentTabIndex = 0;

  constructor(private gestureCtrl: GestureController, private router: Router) {}

  ngOnInit() {}

  ngAfterViewInit() {
    const gesture = this.gestureCtrl.create({
      el: this.content.nativeElement,
      gestureName: 'swipe-tabs',
      onStart: (detail) => this.handleSwipe(detail),
    });

    gesture.enable();
  }

  private handleSwipe(detail: GestureDetail) {
    const { startX, deltaX, velocityX } = detail;
    console.log(
      `Swipe detected: startX=${startX}, deltaX=${deltaX}, velocityX=${velocityX}, windowWidth=${window.innerWidth}`
    );
    // Check if the swipe is not conflicting with back gesture
    if (startX < 60 || startX > window.innerWidth - 60) return;
    if (Math.abs(deltaX) > 50 || Math.abs(velocityX) > 0.18) {
      if (deltaX > 0 && this.currentTabIndex > 0) {
        // Swipe right: navigate to the previous tab
        this.currentTabIndex--;
      } else if (
        deltaX < 0 &&
        this.currentTabIndex < this.tabNames.length - 1
      ) {
        // Swipe left: navigate to the next tab
        this.currentTabIndex++;
      }
    }
    this.router.navigate([`/trade/${this.tabNames[this.currentTabIndex]}`]);
  }
}
