import { TestBed } from '@angular/core/testing';

import { MedialistListQuerieService } from './medialist-list-query.service';

describe('MedialistListQuerieService', () => {
  let service: MedialistListQuerieService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MedialistListQuerieService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
