import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { InvoicesDataService } from './invoices-data.service';

describe('InvoicesDataService', () => {
  let service: InvoicesDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(InvoicesDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
