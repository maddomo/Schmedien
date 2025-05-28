import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardListPage } from './dashboard-list.page';

describe('DashboardListPage', () => {
  let component: DashboardListPage;
  let fixture: ComponentFixture<DashboardListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
