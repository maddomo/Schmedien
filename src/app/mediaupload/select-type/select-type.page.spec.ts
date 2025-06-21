import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectTypePage } from './select-type.page';

describe('SelectTypePage', () => {
  let component: SelectTypePage;
  let fixture: ComponentFixture<SelectTypePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectTypePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
