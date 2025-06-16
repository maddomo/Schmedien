import { TestBed } from '@angular/core/testing';

import { TradelistQueryService } from './tradelist-query.service';

describe('TradelistQueryService', () => {
  let service: TradelistQueryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TradelistQueryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
