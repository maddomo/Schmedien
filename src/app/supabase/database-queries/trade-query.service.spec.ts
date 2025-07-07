import { TestBed } from '@angular/core/testing';

import { TradeQueryService } from './trade-query.service';

describe('TradelistQueryService', () => {
  let service: TradeQueryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TradeQueryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
