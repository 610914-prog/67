import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { TeachersPayrollService } from './teachers-payroll.service';

describe('TeachersPayrollService', () => {
  let service: TeachersPayrollService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(TeachersPayrollService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
