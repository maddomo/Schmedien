import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, PopoverController } from '@ionic/angular';

@Component({
  selector: 'app-list-popover',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <ion-content>
      <ion-list>
        <ion-list-header>
          <ion-label>Meine Listen</ion-label>
        </ion-list-header>

        <ng-container *ngIf="lists && lists.length > 0; else noLists">
          <ion-item
            button
            *ngFor="let list of lists"
            (click)="selectList(list)"
          >
            {{ list.name }}
          </ion-item>
        </ng-container>

        <ng-template #noLists>
          <ion-item lines="none" text-center>
            Du hast noch keine Listen.
          </ion-item>
        </ng-template>
      </ion-list>
    </ion-content>
  `,
})
export class ListPopoverComponent {
  lists: any[] = [];

  constructor(private popoverCtrl: PopoverController) {}

  selectList(list: any) {
    this.popoverCtrl.dismiss(list);
  }
}
