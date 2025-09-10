import { TestBed } from '@angular/core/testing';

import { TaskCatagoryService } from './task-catagory.service';

describe('TaskCatagoryService', () => {
  let service: TaskCatagoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskCatagoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
