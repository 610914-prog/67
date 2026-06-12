import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { StudentCreditsService } from './student-credits.service';

describe('StudentCreditsService', () => {
  let service: StudentCreditsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(StudentCreditsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
