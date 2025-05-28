import { TestBed } from '@angular/core/testing';

import { UserQueryService } from './database-queries/user-query.service';

describe('DatabaseService', () => {
  let service: UserQueryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserQueryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
