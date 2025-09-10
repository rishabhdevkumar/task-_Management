import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserTaskPage } from './user-task.page';

describe('UserTaskPage', () => {
  let component: UserTaskPage;
  let fixture: ComponentFixture<UserTaskPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UserTaskPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
