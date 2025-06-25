import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MediaDetailsUploadPage } from './media-details-upload.page';

describe('MediaDetailsUploadPage', () => {
  let component: MediaDetailsUploadPage;
  let fixture: ComponentFixture<MediaDetailsUploadPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MediaDetailsUploadPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
