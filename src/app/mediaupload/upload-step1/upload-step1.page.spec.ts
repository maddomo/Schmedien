import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UploadStep1Page } from './upload-step1.page';

describe('UploadStep1Page', () => {
  let component: UploadStep1Page;
  let fixture: ComponentFixture<UploadStep1Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadStep1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
