import { TestBed } from '@angular/core/testing';

import { ReviewQueryService } from './review-query.service';

describe('ReviewQueryService', () => {
  let service: ReviewQueryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReviewQueryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
