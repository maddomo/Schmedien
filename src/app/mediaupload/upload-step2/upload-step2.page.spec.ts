import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UploadStep2Page } from './upload-step2.page';

describe('UploadStep2Page', () => {
  let component: UploadStep2Page;
  let fixture: ComponentFixture<UploadStep2Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadStep2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
