import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MytaskPage } from './mytask.page';

describe('MytaskPage', () => {
  let component: MytaskPage;
  let fixture: ComponentFixture<MytaskPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MytaskPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
