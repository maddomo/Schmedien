import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReviewDetailsPage } from './review-details.page';

describe('ReviewDetailsPage', () => {
  let component: ReviewDetailsPage;
  let fixture: ComponentFixture<ReviewDetailsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ReviewDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
