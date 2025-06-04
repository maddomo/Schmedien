import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MediaListDetailsPage } from './media-list-details.page';

describe('MediaListDetailsPage', () => {
  let component: MediaListDetailsPage;
  let fixture: ComponentFixture<MediaListDetailsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MediaListDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
