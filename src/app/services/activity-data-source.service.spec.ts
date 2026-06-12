import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivityDataSourceService } from './activity-data-source.service';

describe('ActivityDataSourceService', () => {
  let service: ActivityDataSourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(ActivityDataSourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
