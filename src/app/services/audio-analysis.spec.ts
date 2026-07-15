import { TestBed } from '@angular/core/testing';

import { AudioAnalysis } from './audio-analysis';

describe('AudioAnalysis', () => {
  let service: AudioAnalysis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AudioAnalysis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
