import { TestBed } from '@angular/core/testing';

import { SeoSevice } from './seo-sevice';

describe('SeoSevice', () => {
  let service: SeoSevice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeoSevice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
