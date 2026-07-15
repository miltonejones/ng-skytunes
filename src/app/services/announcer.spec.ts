import { TestBed } from '@angular/core/testing';

import { Announcer } from './announcer';

describe('Announcer', () => {
  let service: Announcer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Announcer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
