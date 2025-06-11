import { TestBed } from '@angular/core/testing';

import { CreateListEdgeService } from './create-list-edge.service';

describe('CreateListEdgeService', () => {
  let service: CreateListEdgeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CreateListEdgeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
