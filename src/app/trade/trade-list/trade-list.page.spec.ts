import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TradeListPage } from './trade-list.page';

describe('TradeListPage', () => {
  let component: TradeListPage;
  let fixture: ComponentFixture<TradeListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TradeListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
