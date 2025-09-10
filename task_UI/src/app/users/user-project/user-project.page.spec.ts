import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserProjectPage } from './user-project.page';

describe('UserProjectPage', () => {
  let component: UserProjectPage;
  let fixture: ComponentFixture<UserProjectPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UserProjectPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
