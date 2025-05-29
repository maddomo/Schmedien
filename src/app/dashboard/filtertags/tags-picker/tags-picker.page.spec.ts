import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TagsPickerPage } from './tags-picker.page';

describe('TagsPickerPage', () => {
  let component: TagsPickerPage;
  let fixture: ComponentFixture<TagsPickerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TagsPickerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
