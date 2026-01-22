import { TestBed } from '@angular/core/testing';

import { SeoRoutingService } from './seo-routing-service';

describe('SeoRoutingService', () => {
  let service: SeoRoutingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeoRoutingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
