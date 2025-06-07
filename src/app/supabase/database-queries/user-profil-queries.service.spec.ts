import { TestBed } from '@angular/core/testing';

import { UserProfilQueriesService } from './user-profil-queries.service';

describe('UserProfilQueriesService', () => {
  let service: UserProfilQueriesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserProfilQueriesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
