import { TestBed } from '@angular/core/testing';

import { MediaUploadQueryService } from './media-upload-query.service';

describe('MediaUploadQueryService', () => {
  let service: MediaUploadQueryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MediaUploadQueryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
