import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReviewEditPage } from './review-edit.page';

describe('ReviewEditPage', () => {
  let component: ReviewEditPage;
  let fixture: ComponentFixture<ReviewEditPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ReviewEditPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
