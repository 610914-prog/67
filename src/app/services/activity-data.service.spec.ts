import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivityDataService } from './activity-data.service';

describe('ActivityDataService', () => {
  let service: ActivityDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(ActivityDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
