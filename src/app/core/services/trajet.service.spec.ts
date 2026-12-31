import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TrajetService } from './trajet.service';

describe('TrajetService', () => {
  let service: TrajetService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TrajetService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
