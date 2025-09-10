import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AllProjectPage } from './all-project.page';

describe('AllProjectPage', () => {
  let component: AllProjectPage;
  let fixture: ComponentFixture<AllProjectPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AllProjectPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
