import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OfferUploadPage } from './offer-upload.page';

describe('OfferUploadPage', () => {
  let component: OfferUploadPage;
  let fixture: ComponentFixture<OfferUploadPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OfferUploadPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
