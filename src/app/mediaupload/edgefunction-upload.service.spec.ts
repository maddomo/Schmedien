import { TestBed } from '@angular/core/testing';

import { EdgefunctionUploadService } from './edgefunction-upload.service';

describe('EdgefunctionUploadService', () => {
  let service: EdgefunctionUploadService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EdgefunctionUploadService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
