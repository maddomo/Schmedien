import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchMediaPage } from './search-media.page';

describe('SearchMediaPage', () => {
  let component: SearchMediaPage;
  let fixture: ComponentFixture<SearchMediaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchMediaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
