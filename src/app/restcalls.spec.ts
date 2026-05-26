import { TestBed } from '@angular/core/testing';

import { Restcalls } from './restcalls';

describe('Restcalls', () => {
  let service: Restcalls;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Restcalls);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
